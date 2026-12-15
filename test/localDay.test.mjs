import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { localDay } from '../src/localDay.mjs';

// Node reads process.env.TZ again when it is set at run time, so each test pins the zone it needs.
const savedTz = process.env.TZ;
afterEach(() => {
  if (savedTz === undefined) delete process.env.TZ;
  else process.env.TZ = savedTz;
});

test('returns the day of a late UTC evening as is in UTC', () => {
  process.env.TZ = 'UTC';
  assert.equal(localDay(new Date('2026-03-05T23:30:00Z')), '2026-03-05');
});

test('returns the next day for a late UTC evening in a zone ahead of UTC', () => {
  process.env.TZ = 'Asia/Tokyo';
  assert.equal(localDay(new Date('2026-03-05T23:30:00Z')), '2026-03-06');
});

test('returns the previous day for an early January UTC morning in a zone behind UTC', () => {
  process.env.TZ = 'America/New_York';
  assert.equal(localDay(new Date('2026-01-01T02:00:00Z')), '2025-12-31');
});

test('pads a single-digit month and day to two digits', () => {
  process.env.TZ = 'UTC';
  assert.equal(localDay(new Date(2026, 0, 9, 12)), '2026-01-09');
});
