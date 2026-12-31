import { toTrimmedText } from "./toTrimmedText";

// The text as a sentence that another one can follow: with a full stop, unless
// it already ends in a mark of its own, which may stand before a closing quote
// or bracket.
export const toSentence = (text?: unknown): string | undefined => {
  const sentence = toTrimmedText(text);

  return sentence === undefined || /[.!?…]["”»’)]*$/u.test(sentence)
    ? sentence
    : `${sentence}.`;
};
