import { test } from "node:test";
import assert from "node:assert/strict";
import { rectangularArenaBoundary } from "../src/arena-boundary.js";

test("arena boundary is an inset rectangle", () => {
  const [a, b, c, d] = rectangularArenaBoundary(1000, 1000);
  assert.deepEqual([a, b, c, d], [
    { x: 30, y: 45 },
    { x: 970, y: 45 },
    { x: 970, y: 955 },
    { x: 30, y: 955 }
  ]);
});
