import assert from 'node:assert/strict';
import { test } from 'node:test';
import { capitalize } from '../src/capitalize.mjs';

test('upper-cases the first character and keeps the rest', () => {
  assert.equal(capitalize('hello world'), 'Hello world');
});

test('upper-cases a non-ASCII first character', () => {
  assert.equal(capitalize('éclair'), 'Éclair');
});

test('returns an empty text unchanged', () => {
  assert.equal(capitalize(''), '');
});

test('throws on a missing text', () => {
  assert.throws(() => capitalize(undefined), TypeError);
});
