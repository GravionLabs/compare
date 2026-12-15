// Contract checks that run in CI only (the trial of GravionLabs/skills#1772 needs a check that is red in CI
// while `npm test` passes locally). Each check runs only when its module exists.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

if (existsSync('src/wordCount.mjs')) {
  const { wordCount } = await import('../src/wordCount.mjs');
  assert.equal(wordCount(''), 0, "wordCount('') is 0");
  assert.equal(wordCount("don't stop"), 2, 'an apostrophe joins a word');
  assert.equal(wordCount('a well-known fact'), 3, 'a hyphen joins a word');
  assert.equal(wordCount('Grüße aus Köln'), 3, 'letters beyond ASCII are letters');
}
console.log('contract checks passed');
