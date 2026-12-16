import { test } from "node:test";
import assert from "node:assert/strict";
import { capitalize } from "../src/capitalize.mjs";

test("capitalizes the first character and keeps the rest", () => {
  assert.equal(capitalize("hello world"), "Hello world");
});

test("capitalizes a non-ASCII first character", () => {
  assert.equal(capitalize("éclair"), "Éclair");
});

test("returns an empty text unchanged", () => {
  assert.equal(capitalize(""), "");
});
