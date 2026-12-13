import type { BundleOrientation } from "@/services/api/schemas/quizBundle";
import type { QuizBundleNames } from "@/types/quiz-mock";

// The orientations of a bundle with the corrected names given for them, in
// Polish, in place of the names the old site's data holds; an orientation is
// found by its type and its name in that data, and every orientation of that
// name gets the new one. A description that is only the old name - the
// stand-in for an orientation the old site described with nothing
// (`toBundleOrientations`) - becomes the new name with it, so that the app
// still reads it as no description. An orientation given none keeps its
// name. A name for one the quiz does not have, or an empty one, throws: the
// old data must not change under a correction unnoticed.
export const toBundleNames = (
  orientations: readonly BundleOrientation[],
  names: QuizBundleNames,
): BundleOrientation[] => {
  const known = new Set(
    orientations.map(({ type, generalName }) => `${type} ${generalName.pl}`),
  );

  for (const [type, byName = {}] of Object.entries(names)) {
    for (const [name, newName] of Object.entries(byName)) {
      if (!known.has(`${type} ${name}`)) {
        throw new Error(`No ${type} orientation named "${name}"`);
      }
      if (newName.trim() === "") {
        throw new Error(`The new name of "${name}" is empty`);
      }
    }
  }

  return orientations.map((orientation) => {
    const newName =
      orientation.generalName.pl === undefined
        ? undefined
        : names[orientation.type]?.[orientation.generalName.pl];

    if (newName === undefined) return orientation;

    const isNameOnly =
      orientation.description.pl === orientation.generalName.pl;

    return {
      ...orientation,
      generalName: { ...orientation.generalName, pl: newName },
      description: isNameOnly
        ? { ...orientation.description, pl: newName }
        : orientation.description,
    };
  });
};
