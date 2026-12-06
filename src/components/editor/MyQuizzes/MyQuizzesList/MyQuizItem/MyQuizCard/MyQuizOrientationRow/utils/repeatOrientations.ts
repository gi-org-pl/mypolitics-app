import type { MyQuizPreviewOrientation } from "@/types/my-quizzes";

// The quiz's orientations one after another, repeated until the row has
// `length` of them, each with a key of its place.
export const repeatOrientations = (
  orientations: readonly MyQuizPreviewOrientation[],
  length: number,
): { key: string; orientation: MyQuizPreviewOrientation }[] =>
  orientations.length === 0
    ? []
    : Array.from({ length }, (_, place) => ({
        key: `place-${place}`,
        orientation: orientations[place % orientations.length],
      }));
