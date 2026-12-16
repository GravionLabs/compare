import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greet } from '../src/greet.mjs';

test('greets by name', () => {
  assert.equal(greet('Ada'), 'Hello, Ada!');
});

test('greets with the given greeting', () => {
  assert.equal(greet('Ada', 'Hi'), 'Hi, Ada!');
});

test('trims whitespace around the name', () => {
  assert.equal(greet('  Ada '), 'Hello, Ada!');
});

test('greets a whitespace-only name as empty', () => {
  assert.equal(greet('   '), 'Hello, !');
});

test('throws on a missing name', () => {
  assert.throws(() => greet(), TypeError);
});
