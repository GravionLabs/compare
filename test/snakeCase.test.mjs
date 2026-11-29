import assert from 'node:assert/strict';
import { test } from 'node:test';
import { snakeCase } from '../src/snakeCase.mjs';

test('joins the words in lower case with underscores', () => {
  assert.equal(snakeCase('Hello, big World!'), 'hello_big_world');
});

test('a single word is lower case', () => {
  assert.equal(snakeCase('HELLO'), 'hello');
});

test('digits are part of a word', () => {
  assert.equal(snakeCase('release 2 now'), 'release_2_now');
});

test('any run of other characters separates words', () => {
  assert.equal(snakeCase('  a -- b__c  '), 'a_b_c');
});

test('empty text gives an empty string', () => {
  assert.equal(snakeCase(''), '');
});

test('text without letters or digits gives an empty string', () => {
  assert.equal(snakeCase('!!! ???'), '');
});
