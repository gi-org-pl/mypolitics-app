import { createMulberry32 } from "@/utils/number/createMulberry32";

// The noise repeats after TILE_PERIOD units, each of STEPS samples.
const TILE_PERIOD = 16;
const STEPS = 8;
const TILE_SIZE = TILE_PERIOD * STEPS;
const MASK = TILE_SIZE - 1;

// Three scales of it over one another: how fine and how strong each is.
const OCTAVES = [
  { frequency: 1, weight: 0.62 },
  { frequency: 2, weight: 0.27 },
  { frequency: 4, weight: 0.11 },
];

const ease = (share: number) => share * share * (3 - 2 * share);

const createTile = (): Float32Array => {
  const getRandom = createMulberry32(7);
  const tile = new Float32Array(TILE_SIZE * TILE_SIZE);

  for (const { frequency, weight } of OCTAVES) {
    const period = TILE_PERIOD * frequency;
    const knots = Float32Array.from({ length: period * period }, () =>
      getRandom(),
    );
    const getKnot = (column: number, row: number) =>
      knots[(row % period) * period + (column % period)];

    for (let index = 0; index < tile.length; index += 1) {
      const x = ((index % TILE_SIZE) / STEPS) * frequency;
      const y = (Math.floor(index / TILE_SIZE) / STEPS) * frequency;
      const column = Math.floor(x);
      const row = Math.floor(y);
      const across = ease(x - column);
      const down = ease(y - row);
      const above =
        getKnot(column, row) * (1 - across) + getKnot(column + 1, row) * across;
      const below =
        getKnot(column, row + 1) * (1 - across) +
        getKnot(column + 1, row + 1) * across;

      tile[index] += weight * ((above * (1 - down) + below * down) * 2 - 1);
    }
  }

  return tile;
};

let savedTile: Float32Array | undefined;

// Smooth noise between -1 and 1, the same at every call. It is worked out
// once and then only looked up, thousands of times a frame.
export const getSwipeNoise = (x: number, y: number): number => {
  savedTile ??= createTile();

  const across = x * STEPS;
  const down = y * STEPS;
  const column = Math.floor(across);
  const row = Math.floor(down);
  const shareX = across - column;
  const shareY = down - row;
  const upper = (row & MASK) * TILE_SIZE;
  const lower = ((row + 1) & MASK) * TILE_SIZE;
  const left = column & MASK;
  const right = (column + 1) & MASK;

  return (
    (savedTile[upper + left] * (1 - shareX) +
      savedTile[upper + right] * shareX) *
      (1 - shareY) +
    (savedTile[lower + left] * (1 - shareX) +
      savedTile[lower + right] * shareX) *
      shareY
  );
};
