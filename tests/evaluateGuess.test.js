import test from "node:test";
import assert from "node:assert/strict";
import { evaluateGuess, mergeKeyStatuses } from "../src/utils/evaluateGuess.js";

test("marks exact, present, and absent letters", () => {
  assert.deepEqual(evaluateGuess("CRANE", "TRACE"), [
    "present", "correct", "correct", "absent", "correct",
  ]);
});

test("does not award more yellows than unmatched solution letters", () => {
  assert.deepEqual(evaluateGuess("EERIE", "LEVEL"), [
    "present", "correct", "absent", "absent", "absent",
  ]);
});

test("preserves higher-priority keyboard statuses", () => {
  const prior = { A: "correct", B: "present" };
  assert.deepEqual(
    mergeKeyStatuses(prior, "ABACD", ["absent", "absent", "present", "correct", "absent"]),
    { A: "correct", B: "present", C: "correct", D: "absent" },
  );
  assert.deepEqual(prior, { A: "correct", B: "present" });
});
