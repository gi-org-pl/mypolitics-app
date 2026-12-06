import { getSeededRandom } from "@/utils/checkpoint/random/getSeededRandom";
import { createMulberry32 } from "@/utils/number/createMulberry32";

const UINT32_RANGE = 4_294_967_296;

// A sequence of numbers in [0, 1) that depends only on the seed and the
// purpose: each call gives the next one. The start is taken from
// `getSeededRandom`, so a seed is hashed the same way everywhere, and the
// sequence then runs the same small generator (mulberry32) without hashing
// the seed again - fast enough for the tens of thousands of numbers a
// bootstrap needs. Integer arithmetic only; no clock, no `Math.random`.
export const createRandomSequence = (
  seed: string,
  purpose: string,
): (() => number) =>
  createMulberry32(
    Math.floor(getSeededRandom(seed, purpose) * UINT32_RANGE) | 0,
  );
