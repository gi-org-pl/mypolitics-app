// How wide the characters of the titles' face (Poppins, bold) are, in ems,
// each group rounded up to its widest one. A letter with a diacritic is as
// wide as the one without it.
const LETTERS_BY_WIDTH = [
  { width: 0.35, letters: "ijlłI.,:;'" },
  { width: 0.42, letters: 'ft1!"' },
  { width: 0.5, letters: "rzLŁ/()" },
  { width: 0.57, letters: "sEF27?" },
  { width: 0.62, letters: "cekxJPSTZ39-" },
  { width: 0.68, letters: "abdghnopquvyBRY04568" },
  { width: 0.76, letters: "ACDGHKNUVX–" },
  { width: 0.88, letters: "wOQ&%" },
  { width: 1.06, letters: "mMW" },
];

export const TITLE_LETTER_WIDTHS = new Map(
  LETTERS_BY_WIDTH.flatMap(({ width, letters }) =>
    [...letters].map((letter) => [letter, width] as const),
  ),
);

// A character of another script, or a drawn one.
export const UNKNOWN_LETTER_WIDTH = 1.4;
