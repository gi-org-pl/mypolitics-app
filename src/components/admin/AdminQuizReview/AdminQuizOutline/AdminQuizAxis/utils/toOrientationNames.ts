import type { QuizOrientation } from "@/types/orientation";

// The names of the orientations with these ids, in the order of the ids,
// joined with commas. An orientation without a name is left out.
export const toOrientationNames = (
  ids: string[],
  orientations: QuizOrientation[],
): string =>
  ids
    .flatMap((id) => {
      const name = orientations.find((entry) => entry.id === id)?.name;

      return name ? [name] : [];
    })
    .join(", ");
