import type { PoleValues } from "@/types/module-scene";

// Where the marker of an axis stands in the first frame of a scene, before it
// moves to the person's own percents.
export const UNTOUCHED_VALUES: PoleValues = { start: 50, end: 50 };

// The most rows of a ranking a scene draws: more do not fit the stage of a
// phone.
export const MAX_RANKING_ROWS = 4;

// The answers a picture is made of throw their points to it: this many of
// them, the first once the dialog or a new list is in its place, and each
// next one after the pace. An answer throws no more discs than the last
// number, whatever it weighs.
export const THROWN_ANSWERS = 4;
export const TOSS_START_MS = 300;
export const TOSS_PACE_MS = 200;
export const MAX_THROWN_DISCS = 3;
