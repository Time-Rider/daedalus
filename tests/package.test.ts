import { test } from "node:test";
import assert from "node:assert/strict";
import { generateMap, mapCoverage, mapToSvg } from "../src/index.js";
import { minimalEnclosingCircle, signedArea } from "../src/obstacle-shapes.js";
import { circleInsidePolygon } from "../src/geometry.js";
import { polygonDistance } from "../src/arena-collision.js";

function seeded(seed: number): () => number {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
}

test("coverage target produces actual polygon coverage and supports an empty map", () => {
  const empty = generateMap({ coverage: 0 }, seeded(1));
  assert.equal(empty.obstacles.length, 0);
  assert.equal(mapCoverage(empty), 0);
  const map = generateMap({ coverage: 0.05, spawnCount: 2 }, seeded(1));
  const actual = map.obstacles.reduce((sum, polygon) => sum + Math.abs(signedArea(polygon)), 0) /
    Math.abs(signedArea(map.boundary));
  assert.equal(mapCoverage(map), actual);
  assert.ok(actual >= 0.05);
  assert.equal(map.spawnPoints?.length, 2);
  assert.deepEqual(map, generateMap({ coverage: 0.05, spawnCount: 2 }, seeded(1)));
});

test("generated maps have a rectangular boundary", () => {
  const options = { width: 1200, height: 720, coverage: 0.05 };
  const rectangle = generateMap(options, seeded(12));
  const [a, b, c, d] = rectangle.boundary;
  assert.equal(rectangle.boundary.length, 4);
  assert.ok(a.x < b.x && a.y < d.y);
  assert.equal(a.y, b.y);
  assert.equal(b.x, c.x);
  assert.equal(c.y, d.y);
  assert.equal(d.x, a.x);
  assert.ok(rectangle.obstacles.length > 0);
  for (const obstacle of rectangle.obstacles) {
    for (const point of obstacle) assert.ok(circleInsidePolygon(point, 56 - 1e-6, rectangle.boundary));
  }
  assert.equal(rectangle.spawnPoints?.length, 4);
  assert.ok(mapToSvg(rectangle).includes(rectangle.boundary.map(({ x, y }) => `${x},${y}`).join(" ")));
  assert.deepEqual(rectangle, generateMap(options, seeded(12)));
});

test("invalid map options fail explicitly", () => {
  for (const options of [
    { width: NaN }, { height: 0 }, { coverage: 0.31 }, { coverage: -1 }, { spawnCount: 1.5 }, { spawnCount: 0 },
    { obstacleMinCount: 4, obstacleMaxCount: 3 }, { obstacleMinCount: 1.5 }, { obstacleMaxCount: 101 },
    { obstacleMinRadius: 9 }, { obstacleMinRadius: 60, obstacleMaxRadius: 50 },
    { obstacleMinVertices: 2 }, { obstacleMinVertices: 8, obstacleMaxVertices: 7 }, { obstacleMaxVertices: 13 },
    { placementAttempts: 0 }, { placementAttempts: 2.5 }, { clearance: -1 }, { clearance: Infinity }
  ]) {
    assert.throws(() => generateMap(options), RangeError);
  }
});

test("configured count, radius, vertices, and clearance control generated obstacles", () => {
  const options = {
    obstacleMinCount: 4, obstacleMaxCount: 4,
    obstacleMinRadius: 45, obstacleMaxRadius: 45,
    obstacleMinVertices: 6, obstacleMaxVertices: 6,
    placementAttempts: 1000, clearance: 30
  };
  const map = generateMap(options, seeded(12));
  assert.equal(map.obstacles.length, 4);
  for (const [index, polygon] of map.obstacles.entries()) {
    assert.equal(polygon.length, 6);
    assert.ok(Math.abs(minimalEnclosingCircle(polygon).radius - 45) < 1e-6);
    for (const point of polygon) assert.ok(circleInsidePolygon(point, 70 - 1e-6, map.boundary));
    for (const other of map.obstacles.slice(index + 1)) assert.ok(polygonDistance(polygon, other) >= 70 - 1e-6);
  }
  const empty = generateMap({ obstacleMinCount: 0, obstacleMaxCount: 0 }, seeded(12));
  assert.equal(empty.obstacles.length, 0);
});

test("minimum count is honored with a coverage target and impossible settings fail", () => {
  const map = generateMap({ obstacleMinCount: 2, obstacleMaxCount: 4, coverage: 0 }, seeded(3));
  assert.equal(map.obstacles.length, 2);
  const defaultMinimum = generateMap({ obstacleMaxCount: 10, coverage: 0 }, seeded(3));
  assert.equal(defaultMinimum.obstacles.length, 10);
  assert.throws(() => generateMap({
    width: 400, height: 300, obstacleMinCount: 1, obstacleMaxCount: 1,
    obstacleMinRadius: 300, obstacleMaxRadius: 300, placementAttempts: 1
  }, seeded(1)), /Could only place 0 of 1 obstacles/);
});

test("crowded maps report achieved coverage when the target cannot be reached", () => {
  const map = generateMap({ width: 400, height: 300, coverage: 0.3 }, seeded(1));
  assert.ok(mapCoverage(map) < 0.3);
  assert.ok(map.spawnPoints?.length === 4);
});

test("SVG contains the generated boundary and every obstacle", () => {
  const map = generateMap({ coverage: 0.02 }, seeded(2));
  const svg = mapToSvg(map);
  assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.match(svg, /viewBox="0 0 1200 720"/);
  assert.equal((svg.match(/<polygon /g) ?? []).length, map.obstacles.length + 1);
  assert.ok(svg.includes(`${map.boundary[0].x},${map.boundary[0].y}`));
  assert.match(svg, /<\/svg>$/);
});
