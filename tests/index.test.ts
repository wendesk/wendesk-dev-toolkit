import test from "node:test";
import assert from "node:assert/strict";
import {
  AppError,
  createRequestId,
  paginate,
  parsePositiveInteger
} from "../src/index.js";

test("request IDs are UUIDs and unique", () => {
  const first = createRequestId();
  assert.match(first, /^[0-9a-f-]{36}$/i);
  assert.notEqual(first, createRequestId());
});

test("positive integer parser accepts valid values", () => {
  assert.deepEqual(parsePositiveInteger("25", 100), { ok: true, value: 25 });
  assert.deepEqual(parsePositiveInteger(1), { ok: true, value: 1 });
});

test("positive integer parser rejects invalid values", () => {
  for (const value of ["", " ", "0", "-1", "2.5", "abc", "101"]) {
    assert.equal(parsePositiveInteger(value, 100).ok, false, `expected ${JSON.stringify(value)} to fail`);
  }
  assert.equal(parsePositiveInteger(Number.NaN).ok, false);
  assert.equal(parsePositiveInteger("2", 0).ok, false);
});

test("pagination returns correct items and metadata", () => {
  assert.deepEqual(paginate(["a", "b", "c"], 2, 1), {
    items: ["b", "c"],
    total: 3,
    limit: 2,
    offset: 1,
    hasNextPage: false
  });
  assert.equal(paginate([1, 2, 3], 2, 0).hasNextPage, true);
});

test("pagination rejects invalid bounds", () => {
  assert.throws(() => paginate([], 0), RangeError);
  assert.throws(() => paginate([], 2, -1), RangeError);
});

test("AppError exposes stable code and HTTP status", () => {
  const error = new AppError("NOT_FOUND", "Resource not found", 404);
  assert.equal(error.name, "AppError");
  assert.equal(error.code, "NOT_FOUND");
  assert.equal(error.statusCode, 404);
});
