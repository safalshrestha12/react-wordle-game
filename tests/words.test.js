import test from "node:test";
import assert from "node:assert/strict";
import { getRandomSolution, SOLUTION_WORDS, VALID_WORDS } from "../src/utils/words.js";

test("all possible solutions are valid five-letter dictionary words", () => {
  assert.ok(SOLUTION_WORDS.length > 100);
  for (const word of SOLUTION_WORDS) {
    assert.match(word, /^[A-Z]{5}$/);
    assert.ok(VALID_WORDS.has(word));
  }
});

test("accepts a common valid five-letter guess", () => {
  assert.ok(VALID_WORDS.has("HELLO"));
});

test("chooses a different solution when the previous solution is excluded", () => {
  assert.notEqual(getRandomSolution("ABOUT"), "ABOUT");
});
