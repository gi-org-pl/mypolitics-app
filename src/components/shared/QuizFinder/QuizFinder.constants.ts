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

// The layout of a question, shared by the question (`QuizFinderStep`) and its
// skeleton: the question beside its answers from the laptop up, over them
// below.
export const STEP_CLASS_NAME =
  "grid w-full grid-cols-1 gap-4 lg:grid-cols-[minmax(0,26.25rem)_minmax(0,1fr)] lg:items-center lg:gap-x-25";
export const PROMPT_CLASS_NAME = "flex min-w-0 flex-col gap-3";
export const PROMPT_PLACE_CLASS_NAME =
  "shrink-0 grow text-sm leading-5 whitespace-nowrap";
export const PROMPT_ICON_CLASS_NAME =
  "-ml-2.5 w-9 min-w-0 first:ml-0 last:shrink-0 md:-ml-3 md:w-12";
export const ANSWERS_CLASS_NAME =
  "grid w-full grid-cols-1 gap-2 md:grid-cols-2";
export const LAST_ALONE_CLASS_NAME = "md:col-span-2";
