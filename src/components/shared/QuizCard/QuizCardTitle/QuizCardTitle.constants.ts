import type { QuizCardLayout } from "../QuizCard.types";

// White on a tile's picture, in the brand's colour on a light surface.
export const TONE_CLASS_NAMES: Record<QuizCardLayout, string> = {
  tile: "text-white",
  row: "text-gi-primary",
  featured: "text-gi-primary",
};

// The name is sized by the room the title has (`QuizCardName`), so the title
// takes all of it: the line beside the play mark. A row's title has its line
// to itself.
export const ROOM_CLASS_NAMES: Record<QuizCardLayout, string> = {
  tile: "flex-1",
  row: "",
  featured: "flex-1",
};

// The logos are drawn in the brand's colour: white on a tile's picture, as
// they are on the light surface of a row and of a featured card.
export const LOGO_CLASS_NAMES: Record<QuizCardLayout, string> = {
  tile: "block h-7 w-auto max-w-full brightness-0 invert md:h-8",
  row: "block h-5.5 w-auto max-w-full",
  featured: "block h-7 w-auto max-w-full",
};
