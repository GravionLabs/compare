import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greet } from '../src/greet.mjs';

test('greets by name', () => {
  assert.equal(greet('Ada'), 'Hello, Ada!');
});

test('trims whitespace around the name', () => {
  assert.equal(greet('  Ada '), 'Hello, Ada!');
});

test('a whitespace-only name becomes empty', () => {
  assert.equal(greet(' \t\n'), 'Hello, !');
});

test('a missing name is interpolated as before', () => {
  assert.equal(greet(undefined), 'Hello, undefined!');
});

test('greets with the given greeting', () => {
  assert.equal(greet('Ada', 'Hi'), 'Hi, Ada!');
});
