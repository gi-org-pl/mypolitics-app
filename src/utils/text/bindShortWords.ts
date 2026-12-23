// The text with every one-letter word and number held to the word after it by
// a no-break space, so that none is left at the end of a line, as Polish
// typography has it.
export const bindShortWords = (text: string): string =>
  text.replace(/(?<![^\s(„"])([aiouwz]|\d+) (?=\S)/giu, "$1\u00A0");
