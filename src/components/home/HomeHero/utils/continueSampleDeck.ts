import { drawSampleDeck } from "./drawSampleDeck";

// The rest of a round of examples to draw the next one from: only the items
// still given (fewer may be given from one moment to the next), never
// starting with `current`, the example on the card now - and a new round
// once nothing else is left.
export const continueSampleDeck = <Item>(
  deck: readonly Item[],
  items: readonly Item[],
  current: Item | undefined,
  random: () => number = Math.random,
): Item[] => {
  const rest = deck.filter((item) => items.includes(item));

  if (rest.length > 1 && rest[0] === current) {
    rest.push(rest[0]);
    rest.shift();
  }

  return rest.length === 0 || (rest.length === 1 && rest[0] === current)
    ? drawSampleDeck(items, current, random)
    : rest;
};
