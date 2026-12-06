import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";

// The orientation of the quiz named `name`, or the quiz's first one when it
// has no such orientation; nothing when it has none at all.
export const findSampleOrientation = (
  orientations: readonly QuizCatalogueOrientation[],
  name: string,
): QuizCatalogueOrientation | undefined =>
  orientations.find((orientation) => orientation.name === name) ??
  orientations[0];
