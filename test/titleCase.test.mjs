import assert from 'node:assert/strict';
import { test } from 'node:test';
import { titleCase } from '../src/titleCase.mjs';

test('upper-cases the first letter of each word and lower-cases the rest', () => {
  assert.equal(titleCase('hello wORLD'), 'Hello World');
});

test('a single word is capitalised', () => {
  assert.equal(titleCase('hELLO'), 'Hello');
});

test('the rest of a word is lower-cased even when it is all capitals', () => {
  assert.equal(titleCase('JAVASCRIPT rocks'), 'Javascript Rocks');
});

test('only spaces separate words, other characters stay as they are', () => {
  assert.equal(titleCase('hello-world big_one'), 'Hello-world Big_one');
});

test('a word that starts with a digit keeps the digit', () => {
  assert.equal(titleCase('2nd PLACE'), '2nd Place');
});

test('a non-ASCII first letter is upper-cased', () => {
  assert.equal(titleCase('élan VITAL'), 'Élan Vital');
});

test('empty text gives an empty string', () => {
  assert.equal(titleCase(''), '');
});

test('two spaces in a row stay two spaces', () => {
  assert.equal(titleCase('hello  wORLD'), 'Hello  World');
});
