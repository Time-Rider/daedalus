import type { Vector } from "./geometry.js";

/** The arena wall is inset from the canvas edges by these fractions of the arena width and height. */
const INSET_X = 0.03;
const INSET_Y = 0.045;

export function rectangularArenaBoundary(width: number, height: number): Vector[] {
  const left = width * INSET_X;
  const right = width * (1 - INSET_X);
  const top = height * INSET_Y;
  const bottom = height * (1 - INSET_Y);
  return [
    { x: left, y: top },
    { x: right, y: top },
    { x: right, y: bottom },
    { x: left, y: bottom }
  ];
}
