import { createArena, type Arena, type Random } from "./arena.js";
import { defaultConfig } from "./config.js";
import { signedArea } from "./obstacle-shapes.js";

export type { Arena, Random } from "./arena.js";
export type { Vector, Segment } from "./geometry.js";

export interface MapOptions {
  width?: number;
  height?: number;
  /** Target fraction of the boundary area covered by obstacles, from 0 to 0.3. */
  coverage?: number;
  /** Number of spawn points, including the player. */
  spawnCount?: number;
  obstacleMinCount?: number;
  obstacleMaxCount?: number;
  obstacleMinRadius?: number;
  obstacleMaxRadius?: number;
  obstacleMinVertices?: number;
  obstacleMaxVertices?: number;
  placementAttempts?: number;
  /** Extra clearance in addition to the 40-unit passage width. */
  clearance?: number;
}

/** Generate connected polygonal geometry. Coverage is a target, not a guarantee. */
export function generateMap(options: MapOptions = {}, random: Random = Math.random): Arena {
  const { width = 1200, height = 720, spawnCount = 4,
    obstacleMinRadius = defaultConfig.arena.obstacleMinRadius,
    obstacleMaxRadius = defaultConfig.arena.obstacleMaxRadius,
    obstacleMinVertices = defaultConfig.arena.obstacleMinVertices,
    obstacleMaxVertices = defaultConfig.arena.obstacleMaxVertices,
    placementAttempts = defaultConfig.arena.placementAttempts,
    clearance = defaultConfig.arena.clearance } = options;
  const hasCountRange = options.obstacleMinCount !== undefined || options.obstacleMaxCount !== undefined;
  const coverage = options.coverage === undefined ? (hasCountRange ? undefined : 0.1) : options.coverage;
  const obstacleMinCount = options.obstacleMinCount ?? (hasCountRange ? defaultConfig.arena.obstacleMinCount : 0);
  const obstacleMaxCount = options.obstacleMaxCount ?? (hasCountRange ? defaultConfig.arena.obstacleMaxCount : 100);
  if (!Number.isFinite(width) || width < 400 || width > 2400 ||
      !Number.isFinite(height) || height < 300 || height > 1600) {
    throw new RangeError("Width must be 400–2400 and height must be 300–1600.");
  }
  if (coverage !== undefined && (!Number.isFinite(coverage) || coverage < 0 || coverage > 0.3)) {
    throw new RangeError("Coverage must be between 0 and 0.3.");
  }
  if (!Number.isInteger(spawnCount) || spawnCount < 1 || spawnCount > 16) {
    throw new RangeError("Spawn count must be an integer between 1 and 16.");
  }
  if (!Number.isInteger(obstacleMinCount) || !Number.isInteger(obstacleMaxCount) ||
      obstacleMinCount < 0 || obstacleMaxCount > 100 || obstacleMinCount > obstacleMaxCount) {
    throw new RangeError("Obstacle counts must be integers between 0 and 100, with minimum no greater than maximum.");
  }
  if (!Number.isFinite(obstacleMinRadius) || !Number.isFinite(obstacleMaxRadius) ||
      obstacleMinRadius < 10 || obstacleMaxRadius > 300 || obstacleMinRadius > obstacleMaxRadius) {
    throw new RangeError("Obstacle radii must be between 10 and 300, with minimum no greater than maximum.");
  }
  if (!Number.isInteger(obstacleMinVertices) || !Number.isInteger(obstacleMaxVertices) ||
      obstacleMinVertices < 3 || obstacleMaxVertices > 12 || obstacleMinVertices > obstacleMaxVertices) {
    throw new RangeError("Obstacle vertex counts must be integers between 3 and 12, with minimum no greater than maximum.");
  }
  if (!Number.isInteger(placementAttempts) || placementAttempts < 1 || placementAttempts > 10000) {
    throw new RangeError("Placement attempts must be an integer between 1 and 10000.");
  }
  if (!Number.isFinite(clearance) || clearance < 0 || clearance > 200) {
    throw new RangeError("Clearance must be between 0 and 200.");
  }
  return createArena({
    ...defaultConfig,
    arena: { width, height, obstacleMinCount, obstacleMaxCount, obstacleMinRadius, obstacleMaxRadius,
      obstacleMinVertices, obstacleMaxVertices, placementAttempts, clearance },
    bots: { count: spawnCount - 1 },
    targetCoverage: coverage
  }, random);
}

/** Fraction of the arena boundary occupied by obstacles. */
export function mapCoverage(arena: Arena): number {
  return arena.obstacles.reduce((area, obstacle) => area + Math.abs(signedArea(obstacle)), 0) /
    Math.abs(signedArea(arena.boundary));
}

/** Serialize the boundary and obstacles as a standalone SVG document. */
export function mapToSvg(arena: Arena): string {
  const points = (polygon: Arena["boundary"]) => polygon.map(({ x, y }) => `${x},${y}`).join(" ");
  const obstacles = arena.obstacles.map((obstacle) =>
    `  <polygon points="${points(obstacle)}" fill="#192d3c" stroke="#88a8ac" stroke-width="2"/>`
  ).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${arena.width} ${arena.height}" width="${arena.width}" height="${arena.height}">
  <polygon points="${points(arena.boundary)}" fill="#dbe5d9" stroke="#192d3c" stroke-width="4"/>
${obstacles}
</svg>`;
}
