import { SAMPLE_ANSWER_MAX_POINTS } from "@/constants/module-scene";

const FULL = SAMPLE_ANSWER_MAX_POINTS;

// The points of the sample questions of a trait, before any answer: all of
// them for a trait the person has, and all but the first question's for one
// they do not, so that the first answer can win it.
export const EARNED_POINTS: readonly number[] = [FULL, FULL, FULL];
export const MISSED_POINTS: readonly number[] = [0, FULL, FULL];

// The ring in its first frame.
export const NO_POINTS: readonly number[] = [0, 0, 0];
