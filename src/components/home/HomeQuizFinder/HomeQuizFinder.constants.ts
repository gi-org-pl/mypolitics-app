import { HOME_HERO_COLORS } from "@/constants/home";

// How long a question takes to give way to the next one, and the last one to
// the row of answers.
export const FOLD_MS = 250;

// The picture behind the questions: the identity quiz's pattern in the
// myPolitics blues, as the hero draws it, here in its light version. The
// section belongs to no quiz, so it wears the colours of the site.
export const FINDER_BACKGROUND = {
  slug: "mypolitics",
  colors: HOME_HERO_COLORS,
} as const;
