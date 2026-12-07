// A new array with the same items in a random order (Fisher-Yates), each
// order as likely as any other. `random` gives a number in [0, 1); it is
// Math.random unless a test seeds it.
export const shuffle = <Item>(
  items: readonly Item[],
  random: () => number = Math.random,
): Item[] => {
  const shuffled = [...items];

  for (let last = shuffled.length - 1; last > 0; last -= 1) {
    const picked = Math.floor(random() * (last + 1));

    [shuffled[last], shuffled[picked]] = [shuffled[picked], shuffled[last]];
  }

  return shuffled;
};
