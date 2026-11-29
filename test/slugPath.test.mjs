import assert from 'node:assert/strict';
import { test } from 'node:test';
import { slugPath } from '../src/slugPath.mjs';

test('joins the slug of every part with a slash', () => {
  assert.equal(slugPath(['My Docs', 'A B']), 'my-docs/a-b');
});

test('a single part gives its slug without a slash', () => {
  assert.equal(slugPath(['Hello, World!']), 'hello-world');
});

test('no parts gives an empty path', () => {
  assert.equal(slugPath([]), '');
});
