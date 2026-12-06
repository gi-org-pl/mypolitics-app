// The step of the generator and the number of values 32 bits can hold.
const GENERATOR_STEP = 0x6d_2b_79_f5;
const UINT32_RANGE = 4_294_967_296;

// A sequence of numbers in [0, 1) from a 32-bit seed (mulberry32): each call
// gives the next one. The same seed gives the same sequence everywhere.
// Integer arithmetic only; no clock, no `Math.random`.
export const createMulberry32 = (seed: number): (() => number) => {
  let state = seed | 0;

  return () => {
    state = (state + GENERATOR_STEP) | 0;

    let value = Math.imul(state ^ (state >>> 15), state | 1);

    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);

    return ((value ^ (value >>> 14)) >>> 0) / UINT32_RANGE;
  };
};
