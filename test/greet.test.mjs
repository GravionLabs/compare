import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greet } from '../src/greet.mjs';

test('greets by name', () => {
  assert.equal(greet('Ada'), 'Hello, Ada!');
});

test('trims whitespace around the name', () => {
  assert.equal(greet('  Ada '), 'Hello, Ada!');
});

test('handles an empty or missing name', () => {
  assert.equal(greet('   '), 'Hello, !');
  assert.equal(greet(undefined), 'Hello, undefined!');
});

test('greets with the given greeting', () => {
  assert.equal(greet('Ada', 'Hi'), 'Hi, Ada!');
});
