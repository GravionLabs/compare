import assert from "node:assert/strict";
import { test } from "node:test";
import { squish } from "../src/squish.mjs";

test("trims and collapses whitespace runs to one space", () => {
  assert.equal(squish("  a \t b\n\nc "), "a b c");
});

test("returns the empty text unchanged", () => {
  assert.equal(squish(""), "");
});

test("throws on a missing text", () => {
  assert.throws(() => squish(), TypeError);
});
