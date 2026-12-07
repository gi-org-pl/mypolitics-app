import type { HomeHeroSampleMotion } from "../HomeHeroSample.types";

// How an example moves: an entering one slides in from the right and fades
// in, a leaving one slides out to the left and fades out - its position and
// its opacity only, over HOME_HERO_SAMPLE_SLIDE_MS. One drawn in place does
// not move. Under reduced motion the change is instant.
export const SAMPLE_MOTION_CLASS_NAMES: Record<HomeHeroSampleMotion, string> = {
  none: "",
  enter:
    "transition-[translate,opacity] ease-in-out motion-reduce:transition-none starting:translate-x-full starting:opacity-0",
  leave:
    "-translate-x-full opacity-0 transition-[translate,opacity] ease-in-out motion-reduce:transition-none",
};

// The name of the identity and the line of its confidence bar - also for
// the unseen copies that keep the height of the tallest name.
export const SAMPLE_NAME_CLASS_NAME =
  "font-(family-name:--font-family-poppins) text-xl leading-6.5 font-bold wrap-break-word";
export const SAMPLE_BAR_LINE_CLASS_NAME = "text-base leading-5 font-bold";
