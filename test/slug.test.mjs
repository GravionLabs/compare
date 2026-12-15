import assert from 'node:assert/strict';
import { test } from 'node:test';
import { slug } from '../src/slug.mjs';

test('lower cases the text and joins words with a dash', () => {
  assert.equal(slug('Hello, World!'), 'hello-world');
});

test('a run of other characters becomes one dash', () => {
  assert.equal(slug('a   --  b'), 'a-b');
});

test('keeps digits', () => {
  assert.equal(slug('Release 2 now'), 'release-2-now');
});

test('no dash at the ends', () => {
  assert.equal(slug('  !Hi!  '), 'hi');
});

test('writes German umlauts and ß as ASCII', () => {
  assert.equal(slug('Grüße aus Köln'), 'gruesse-aus-koeln');
  assert.equal(slug('Müller Straße'), 'mueller-strasse');
  assert.equal(slug('ÄÖÜ äöü'), 'aeoeue-aeoeue');
});

test('keeps letters of other scripts', () => {
  assert.equal(slug('Café au lait'), 'café-au-lait');
  assert.equal(slug('Привет мир'), 'привет-мир');
});

test('empty text gives an empty slug', () => {
  assert.equal(slug(''), '');
});

test('text without letters or digits gives an empty slug', () => {
  assert.equal(slug('!!! ???'), '');
});

test('the default separator is a dash', () => {
  assert.equal(slug('Hello World'), 'hello-world');
});

test('joins words with the given separator', () => {
  assert.equal(slug('Hello World', '_'), 'hello_world');
});

test('a run of other characters becomes one given separator', () => {
  assert.equal(slug('a   --  b', '_'), 'a_b');
});

test('trims the given separator at both ends', () => {
  assert.equal(slug('  !Hi!  ', '_'), 'hi');
  assert.equal(slug('__Hi__', '_'), 'hi');
});

test('a separator with regex characters is taken literally', () => {
  assert.equal(slug('Hello World', '.'), 'hello.world');
  assert.equal(slug('.Hi.', '.'), 'hi');
});
