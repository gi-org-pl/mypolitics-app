import {
  TITLE_LETTER_WIDTHS,
  UNKNOWN_LETTER_WIDTH,
} from "@/constants/title-letter-widths";

// A line breaks at a space and after a hyphen or a dash, which counts with
// the word it ends; a non-breaking space holds its two words together.
const WORDS = /(?:[^\s‐–—-]|\u00a0)+[‐–—-]?/g;
const DIACRITICS = /\p{Mn}/gu;

/**
 * How wide the longest part of a title that a line cannot break is, in ems of
 * the title's size: as wide as the browser draws it, or a little wider.
 */
export const getLongestWordWidth = (title: string): number =>
  Math.max(
    0,
    ...(title.match(WORDS) ?? []).map((word) =>
      [...word.normalize("NFD").replace(DIACRITICS, "")].reduce(
        (width, letter) =>
          width + (TITLE_LETTER_WIDTHS.get(letter) ?? UNKNOWN_LETTER_WIDTH),
        0,
      ),
    ),
  );
