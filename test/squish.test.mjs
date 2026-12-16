import { test } from "node:test";
import assert from "node:assert/strict";
import { squish } from "../src/squish.mjs";

test("trims and collapses runs of whitespace", () => {
  assert.equal(squish("  a \t b\n\nc "), "a b c");
});

test("returns the empty text for the empty text", () => {
  assert.equal(squish(""), "");
});

test("throws on a missing text", () => {
  assert.throws(() => squish(undefined), TypeError);
});
