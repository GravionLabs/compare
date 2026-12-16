import assert from 'node:assert/strict';
import { test } from 'node:test';
import { capitalize } from '../src/capitalize.mjs';

test('upper-cases the first character and keeps the rest unchanged', () => {
  assert.equal(capitalize('hello world'), 'Hello world');
  assert.equal(capitalize('hELLO'), 'HELLO');
});

test('a non-ASCII first character is upper-cased', () => {
  assert.equal(capitalize('éclair'), 'Éclair');
});

test('empty text is returned unchanged', () => {
  assert.equal(capitalize(''), '');
});
