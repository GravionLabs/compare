import assert from 'node:assert/strict';
import { test } from 'node:test';
import { caseVariants } from '../src/caseVariants.mjs';

test('returns the camel and snake variants of the text', () => {
  assert.deepEqual(caseVariants('A b'), { camel: 'aB', snake: 'a_b' });
});

test('words of several kinds of separator give the same variants', () => {
  assert.deepEqual(caseVariants('Hello, big World!'), { camel: 'helloBigWorld', snake: 'hello_big_world' });
});

test('a single word is lower case in both variants', () => {
  assert.deepEqual(caseVariants('HELLO'), { camel: 'hello', snake: 'hello' });
});

test('digits are part of a word', () => {
  assert.deepEqual(caseVariants('release 2 now'), { camel: 'release2Now', snake: 'release_2_now' });
});

test('empty text gives empty variants', () => {
  assert.deepEqual(caseVariants(''), { camel: '', snake: '' });
});

test('text without letters or digits gives empty variants', () => {
  assert.deepEqual(caseVariants('!!! ???'), { camel: '', snake: '' });
});
