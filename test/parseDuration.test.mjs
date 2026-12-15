import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseDuration } from '../src/parseDuration.mjs';

test('returns the milliseconds of a duration without spaces', () => {
  assert.equal(parseDuration('1h30m'), 5400000);
});

test('returns the milliseconds of a single unit', () => {
  assert.equal(parseDuration('45s'), 45000);
});

test('accepts parts separated by spaces', () => {
  assert.equal(parseDuration('2d 4h'), 187200000);
  assert.equal(parseDuration('1h 30m'), 5400000);
});

test('accepts every unit in the order d, h, m, s, ms', () => {
  assert.equal(parseDuration('1d 2h 3m 4s 5ms'), 93784005);
});

test('reads ms as milliseconds and not as minutes', () => {
  assert.equal(parseDuration('5ms'), 5);
  assert.equal(parseDuration('1m5ms'), 60005);
});

test('throws a SyntaxError naming the text when the text is empty', () => {
  assert.throws(() => parseDuration(''), { name: 'SyntaxError', message: /""/ });
});

test('throws a SyntaxError naming the text when the text has only spaces', () => {
  assert.throws(() => parseDuration('   '), { name: 'SyntaxError', message: /"   "/ });
});

test('throws a SyntaxError naming the text for an unknown unit', () => {
  assert.throws(() => parseDuration('3w'), { name: 'SyntaxError', message: /"3w"/ });
});

test('throws a SyntaxError naming the text when a unit appears twice', () => {
  assert.throws(() => parseDuration('1h2h'), { name: 'SyntaxError', message: /"1h2h"/ });
});

test('throws a SyntaxError naming the text when the units are out of order', () => {
  assert.throws(() => parseDuration('30m1h'), { name: 'SyntaxError', message: /"30m1h"/ });
  assert.throws(() => parseDuration('1s 1d'), { name: 'SyntaxError', message: /"1s 1d"/ });
});
