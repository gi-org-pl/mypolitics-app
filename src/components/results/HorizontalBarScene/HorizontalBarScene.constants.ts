// The most results a race shows: as many rows as fit the stage of a phone.
export const RACE_SIZE = 4;

// Which racers, by the place they start from, the sample statements speak
// for, by the number of racers: mostly two at once, and first the ones
// behind the leader, so that the first answers change the order.
export const RACE_SUPPORTERS: Record<number, readonly (readonly number[])[]> = {
  1: [[0]],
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

// The names of the racers where a ranking has nobody to show.
export const SAMPLE_RACERS: readonly { letter: string; value: number }[] = [
  { letter: "A", value: 62 },
  { letter: "B", value: 54 },
  { letter: "C", value: 41 },
];
