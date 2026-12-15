import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kebabCase } from '../src/kebabCase.mjs';

test('joins the words in lower case with hyphens', () => {
  assert.equal(kebabCase('Hello World 2'), 'hello-world-2');
});

test('empty text gives an empty string', () => {
  assert.equal(kebabCase(''), '');
});
