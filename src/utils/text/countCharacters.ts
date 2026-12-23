// How many characters a text has, as the API counts them against a length: an
// emoji written as a pair of code units is one, and a variation selector, which
// only picks how the character before it is drawn, is none.
export const countCharacters = (text: string): number =>
  [...text].filter((character) => !/\uFE0E|\uFE0F/.test(character)).length;
