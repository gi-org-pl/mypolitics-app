import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

// While the quiz is on its way.
export const NO_ORIENTATIONS: QuizCatalogueEntry["orientations"] = [];

// The quiz's name as the page's heading, when it has no logo, and the lines
// that hold its place.
export const HERO_NAME_CLASS_NAME =
  "font-(family-name:--font-family-poppins) text-[clamp(1.5rem,8vw,2.25rem)] leading-tight font-bold wrap-break-word md:text-[56px] md:leading-16";

// The example result beside the start: a real identity of the quiz and the
// confidence the result screen would give it (the design of #617). It is
// the first example drawn - also in the prerender - and the one assistive
// technology hears.
export const SAMPLE_IDENTITY_NAME = "Zielony postępowiec";
export const SAMPLE_CONFIDENCE = 87;

// After the first example, the others of the quiz follow one by one in a
// random order, each with a random confidence: high, as the closest match a
// result names is, but never a sure 100%.
export const SAMPLE_CONFIDENCE_MIN = 62;
export const SAMPLE_CONFIDENCE_MAX = 96;

// How long an example stays before the next one comes, counted from the
// moment it started to slide in (HOME_HERO_SAMPLE_SLIDE_MS of it is the
// slide): about three and a half seconds standing still.
export const SAMPLE_STEP_MS = 4000;

// How much taller than the first example's name another name may be laid
// out and still fit the card: the rounding of line boxes, never a line more.
export const SAMPLE_NAME_HEIGHT_TOLERANCE_PX = 1;

// The card of the example result, and its place: across the hero under the
// text, or beside it from the laptop up.
export const SAMPLE_CARD_CLASS_NAME =
  "@container flex w-full min-w-0 overflow-hidden rounded-3xl border border-white/20 bg-mp-dark-teal/80 p-5 max-[360px]:p-4";
export const SAMPLE_PLACE_CLASS_NAME =
  "relative w-full min-w-0 lg:w-95 lg:shrink-0";

// The name of the identity and the line of its confidence bar: in an
// example (HomeHeroSampleExample) and in the unseen layout that keeps the
// card's height and measures the names (HomeHeroSampleSizer), which must
// lay them out alike, and in the skeleton of the card.
export const SAMPLE_NAME_CLASS_NAME =
  "font-(family-name:--font-family-poppins) text-xl leading-6.5 font-bold wrap-break-word";
export const SAMPLE_BAR_LINE_CLASS_NAME = "text-base leading-5 font-bold";
