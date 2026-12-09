import { shuffle } from "@/utils/array/shuffle";

// The next round of examples: every item once, in a random order, and never
// starting with `last`, the example on the card now, so that no example
// follows itself - unless it is the only one.
export const drawSampleDeck = <Item>(
  items: readonly Item[],
  last: Item | undefined,
  random: () => number = Math.random,
): Item[] => {
  const deck = shuffle(items, random);

  if (deck.length > 1 && deck[0] === last) {
    [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
  }

  return deck;
};
