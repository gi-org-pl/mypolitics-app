// The lines of the quiz tagged for the hero (`QUIZ_PLACEHOLDER_COUNTS`), which
// move everything under the hero when they are more or fewer than here.

// Its name, as text: the file its data names is no logo (`readQuizLogoUrl`).
// Two lines, and one on the widest phones, before the letters of a tablet.
export const NAME_LINES = [
  "w-[7.75em] max-w-full",
  "w-[8.25em] max-w-full min-[660px]:max-md:hidden",
];

// What it says of itself: three lines on a phone and four on a narrow one, two
// on a tablet, three on the narrowest laptop, where the example beside
// them leaves less room, and two on a wider screen.
export const TEXT_LINES = [
  "w-full",
  "w-11/12",
  "w-full min-[375px]:hidden",
  "w-3/5 sm:hidden lg:max-[1040px]:flex",
];

// The chips of the facts, as wide as the real ones, so that they take a second
// row where those do: the questions, how many times it was solved and the
// time.
export const FACT_WIDTHS = ["w-19", "w-26.5", "w-24"];
