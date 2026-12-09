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
