import { getSeededRandom } from "@/utils/checkpoint/random/getSeededRandom";

const GENERATOR_STEP = 0x6d_2b_79_f5;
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
): (() => number) => {
  let state = Math.floor(getSeededRandom(seed, purpose) * UINT32_RANGE) | 0;

  return () => {
    state = (state + GENERATOR_STEP) | 0;

    let value = Math.imul(state ^ (state >>> 15), state | 1);

    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);

    return ((value ^ (value >>> 14)) >>> 0) / UINT32_RANGE;
  };
};
