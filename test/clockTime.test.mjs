import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { clockTime } from '../src/clockTime.mjs';

// Node reads process.env.TZ again when it is set at run time, so each test pins the zone it needs.
const savedTz = process.env.TZ;
afterEach(() => {
  if (savedTz === undefined) delete process.env.TZ;
  else process.env.TZ = savedTz;
});

test('returns the 24-hour time of a late UTC evening as is in UTC', () => {
  process.env.TZ = 'UTC';
  assert.equal(clockTime(new Date('2026-03-05T23:30:00Z')), '23:30');
});

test('returns the local hour in a zone ahead of UTC', () => {
  process.env.TZ = 'Asia/Tokyo';
  assert.equal(clockTime(new Date('2026-03-05T23:30:00Z')), '08:30');
});

test('pads a single-digit hour to two digits before 10:00', () => {
  process.env.TZ = 'UTC';
  assert.equal(clockTime(new Date(2026, 0, 9, 9, 5)), '09:05');
});

test('returns midnight as 00:00, not 24:00', () => {
  process.env.TZ = 'UTC';
  assert.equal(clockTime(new Date(2026, 0, 9, 0, 0)), '00:00');
});
