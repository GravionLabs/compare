import assert from 'node:assert/strict';
import { test } from 'node:test';
import { shout } from '../src/shout.mjs';

test('shouts the text in upper case with a bang', () => {
  assert.equal(shout('hi'), 'HI!');
});
