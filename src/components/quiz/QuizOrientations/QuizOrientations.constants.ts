import type { ResultModuleType } from "@/types/results";

// Fewer are no section. A quiz that checks knowledge has one or two
// orientations, such as right and wrong, which say nothing about the quiz.
export const MIN_ORIENTATION_COUNT = 3;

// As many orientations as are read in one go: three rows of a wide screen. Up
// to this many are one list, whatever groups they are of, and a longer list
// starts with this many of them.
export const ORIENTATION_PREVIEW_COUNT = 12;

// A list this much longer than the preview is still shown whole: a button
// that uncovers a single row would take the place of that row.
export const ORIENTATION_PREVIEW_SLACK = 4;

// The modules whose title can name a group they list, the plainest title
// first: a ranking is titled with what it ranks.
export const NAMING_MODULE_TYPES: readonly ResultModuleType[] = [
  "horizontal_bar",
  "archetype",
  "traits",
];
