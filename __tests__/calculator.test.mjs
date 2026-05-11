import test from "node:test";
import assert from "node:assert/strict";
import { evaluateExpression } from "../src/lib/calculator.ts";
import { convertCurrency } from "../src/data/currencies.ts";

test("evaluates normal calculator expressions", () => {
  assert.equal(evaluateExpression("2+3×4").value, 14);
  assert.equal(evaluateExpression("(10−2)÷4").value, 2);
  assert.equal(evaluateExpression("2^3").value, 8);
  assert.equal(evaluateExpression("10%3").value, 1);
});

test("returns useful errors", () => {
  const result = evaluateExpression("4÷0");
  assert.equal(result.ok, false);
  assert.match(result.error, /divide by zero/i);
});

test("converts between bundled currencies", () => {
  assert.equal(convertCurrency(1, "USD", "INR"), 83.2);
  assert.equal(Number(convertCurrency(83.2, "INR", "USD").toFixed(2)), 1);
});
