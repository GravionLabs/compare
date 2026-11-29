import assert from 'node:assert/strict';
import { test } from 'node:test';
import { clamp } from '../src/clamp.mjs';

test('returns the value when it is within the bounds', () => {
  assert.equal(clamp(2, 0, 3), 2);
});

test('returns the max when the value is above it', () => {
  assert.equal(clamp(5, 0, 3), 3);
});

test('returns the min when the value is below it', () => {
  assert.equal(clamp(-1, 0, 3), 0);
});

test('returns the bounds themselves unchanged', () => {
  assert.equal(clamp(0, 0, 3), 0);
  assert.equal(clamp(3, 0, 3), 3);
});
