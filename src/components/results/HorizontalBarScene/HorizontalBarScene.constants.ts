// Which racers, by the place they start from, the sample statements speak
// for, by the number of racers: mostly two at once, and first the ones
// behind the leader, so that the first answers change the order.
export const RACE_SUPPORTERS: Record<number, readonly (readonly number[])[]> = {
  2: [[1], [0]],
  3: [
    [1, 2],
    [0, 2],
    [0, 1],
  ],
  4: [
    [1, 2],
    [1, 3],
    [0, 2],
  ],
};
