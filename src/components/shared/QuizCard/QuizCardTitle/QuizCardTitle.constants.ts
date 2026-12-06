import type { QuizCardLayout } from "../QuizCard.types";

// The name wraps rather than being cut: 24/32 px on a tile from the tablet
// up, 20/28 px below, 16/22 px on a phone row, 20/28 px in the brand's
// colour on a featured card.
export const TITLE_CLASS_NAMES: Record<QuizCardLayout, string> = {
  tile: "min-w-0 font-(family-name:--font-family-poppins) text-xl leading-7 font-bold wrap-break-word text-white md:text-2xl md:leading-8",
  row: "min-w-0 font-(family-name:--font-family-poppins) text-base leading-5.5 font-bold wrap-break-word text-gi-primary",
  featured:
    "min-w-0 font-(family-name:--font-family-poppins) text-xl leading-7 font-bold wrap-break-word text-gi-primary",
};

// The logos are drawn in the brand's colour: white on a tile's picture, as
// they are on the light surface of a row and of a featured card.
export const LOGO_CLASS_NAMES: Record<QuizCardLayout, string> = {
  tile: "block h-7 w-auto max-w-full brightness-0 invert md:h-8",
  row: "block h-5.5 w-auto max-w-full",
  featured: "block h-7 w-auto max-w-full",
};
