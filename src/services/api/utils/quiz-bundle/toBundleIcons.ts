import { ORIENTATION_ICONS } from "@/constants/orientation-icon/orientationIcons";
import type { BundleOrientation } from "@/services/api/schemas/quizBundle";
import type { QuizBundleIcons } from "@/types/quiz-mock";

// The orientations of a bundle with the icons given for them: the id of each
// icon is written as the orientation's image, in place of the old site's
// picture. An orientation is found by its type and its Polish name, and every
// orientation of that name gets the icon; one given none keeps its image. An
// icon for a name the quiz does not have, or one that is not in the set,
// throws: a renamed orientation must not lose its icon unnoticed.
export const toBundleIcons = (
  orientations: readonly BundleOrientation[],
  icons: QuizBundleIcons,
): BundleOrientation[] => {
  const names = new Set(
    orientations.map(({ type, generalName }) => `${type} ${generalName.pl}`),
  );

  for (const [type, byName = {}] of Object.entries(icons)) {
    for (const [name, icon] of Object.entries(byName)) {
      if (!names.has(`${type} ${name}`)) {
        throw new Error(`No ${type} orientation named "${name}"`);
      }
      if (!Object.hasOwn(ORIENTATION_ICONS, icon)) {
        throw new Error(`The icon of "${name}" is not in the set`);
      }
    }
  }

  return orientations.map((orientation) => {
    const icon =
      orientation.generalName.pl === undefined
        ? undefined
        : icons[orientation.type]?.[orientation.generalName.pl];

    return icon ? { ...orientation, logoUrl: icon } : orientation;
  });
};
