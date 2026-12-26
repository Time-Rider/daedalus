# Daedalus map generator

Connected polygonal map generation adapted from [ray-tanks](https://github.com/Time-Rider/ray-tanks), including its generator and geometry tests. Licensed under MIT; see LICENSE.

Requires Node.js 22.18 or newer.

```sh
npm install
npm test
npm run build
npm run dev
```

Open the address printed by Vite to use the map lab. Set the target coverage, map dimensions, obstacle count, radius and vertex ranges, placement attempts and clearance, then generate a map. Count limits and available space can prevent the target coverage from being reached. Maps have rectangular boundaries. Generated maps are held in memory; **Save SVG** downloads the currently displayed map.

## Package API

```ts
import { generateMap, mapCoverage, mapToSvg } from "daedalus-map-generator";

const map = generateMap({
  width: 1200, height: 720,
  obstacleMinCount: 10, obstacleMaxCount: 20,
  obstacleMinRadius: 30, obstacleMaxRadius: 85,
  obstacleMinVertices: 3, obstacleMaxVertices: 12,
  placementAttempts: 1000, clearance: 16
});
console.log(map.boundary, map.obstacles, map.spawnPoints, mapCoverage(map));
const svg = mapToSvg(map);
```

`generateMap(options?, random?)` accepts an optional random function returning values in `[0, 1)` for reproducible generation. Width is 400–2400 and height 300–1600. Obstacle counts are integers from 0–100, radii are 10–300, vertices are integers from 3–12, placement attempts are integers from 1–10000, and clearance is 0–200. For each range, minimum must not exceed maximum. Clearance is extra space in addition to the generator's fixed 40-unit passage width.

When an obstacle count bound is specified, the generator chooses a random count within the range; omitted count bounds default to 10 and 20. Crowded maps may contain fewer than the chosen count, but never fewer than the minimum. If the minimum cannot be placed, generation throws. The existing optional `coverage` target (0–0.3) remains supported; without a count bound or coverage it defaults to 0.1. When both are given, generation honors the minimum count and stops at the coverage target or maximum count, subject to the placement budget. Actual coverage may differ from the target.

The generator preserves connected passages and spawn-space checks (four spawn points by default, configurable via the existing `spawnCount` option from 1–16). It throws for invalid settings or if a connected arena with enough spawn space cannot be created. SVG output contains the boundary and obstacle polygons; spawn points remain available in the generated data.

`npm run build:package` creates the ESM package and TypeScript declarations in `dist/`; `npm run build:app` creates the independent browser app in `dist-app/`. The package has no runtime dependencies.
