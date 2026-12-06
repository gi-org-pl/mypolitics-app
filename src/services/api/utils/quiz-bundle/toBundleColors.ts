import { ORIENTATION_PALETTE } from "@/constants/color";
import type { BundleOrientation } from "@/services/api/schemas/quizBundle";
import type { QuizBundleColors } from "@/types/quiz-mock";

// The orientations of a bundle with the colours given for them, each written
// as its palette id, as the editor saves a colour; an orientation is found by
// its type and its Polish name, and every orientation of that name gets the
// colour. An orientation given none keeps its own. A colour for a name the
// quiz does not have, or a number that is no palette id, throws.
export const toBundleColors = (
  orientations: readonly BundleOrientation[],
  colors: QuizBundleColors,
): BundleOrientation[] => {
  const names = new Set(
    orientations.map(({ type, generalName }) => `${type} ${generalName.pl}`),
  );

  for (const [type, byName = {}] of Object.entries(colors)) {
    for (const [name, id] of Object.entries(byName)) {
      if (!names.has(`${type} ${name}`)) {
        throw new Error(`No ${type} orientation named "${name}"`);
      }
      if (!Number.isInteger(id) || id < 1 || id > ORIENTATION_PALETTE.length) {
        throw new Error(`The colour of "${name}" is no palette id: ${id}`);
      }
    }
  }

  return orientations.map((orientation) => {
    const id =
      orientation.generalName.pl === undefined
        ? undefined
        : colors[orientation.type]?.[orientation.generalName.pl];

    return id === undefined
      ? orientation
      : { ...orientation, color: String(id) };
  });
};
