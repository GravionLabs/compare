import assert from 'node:assert/strict';
import { test } from 'node:test';
import { capitalize } from '../src/capitalize.mjs';

test('upper-cases the first character and keeps the rest', () => {
  assert.equal(capitalize('hello world'), 'Hello world');
});

test('a non-ASCII first character is upper-cased', () => {
  assert.equal(capitalize('éclair'), 'Éclair');
});

test('the rest of the text is left unchanged', () => {
  assert.equal(capitalize('hELLO World'), 'HELLO World');
});

test('empty text is returned unchanged', () => {
  assert.equal(capitalize(''), '');
});
