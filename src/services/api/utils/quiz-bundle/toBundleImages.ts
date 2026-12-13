import type { BundleOrientation } from "@/services/api/schemas/quizBundle";
import type { QuizBundleImages } from "@/types/quiz-mock";
import { toLibraryAssetId } from "@/utils/asset-library/toLibraryAssetId";

// The orientations of a bundle with the images given for them: the address
// of each, a file of the asset library, is written as the orientation's
// image in place of the old site's picture. An orientation is found by its
// type and its Polish name, and every orientation of that name gets the
// image; one given none keeps its own. An image for a name the quiz does not
// have, or one that is not a file of the library, throws: a renamed
// orientation must not lose its logo unnoticed. An image whose asset has a
// colour in `tileColors` (the background of a party tile, by asset id) also
// gives the orientation that colour, so a party is the colour of its logo.
export const toBundleImages = (
  orientations: readonly BundleOrientation[],
  images: QuizBundleImages,
  tileColors: Readonly<Record<string, string>> = {},
): BundleOrientation[] => {
  const names = new Set(
    orientations.map(({ type, generalName }) => `${type} ${generalName.pl}`),
  );

  for (const [type, byName = {}] of Object.entries(images)) {
    for (const [name, image] of Object.entries(byName)) {
      if (!names.has(`${type} ${name}`)) {
        throw new Error(`No ${type} orientation named "${name}"`);
      }
      if (toLibraryAssetId(image) === undefined) {
        throw new Error(`The image of "${name}" is not a file of the library`);
      }
    }
  }

  return orientations.map((orientation) => {
    const image =
      orientation.generalName.pl === undefined
        ? undefined
        : images[orientation.type]?.[orientation.generalName.pl];

    if (!image) return orientation;

    const color = tileColors[toLibraryAssetId(image) ?? ""];

    return color
      ? { ...orientation, logoUrl: image, color }
      : { ...orientation, logoUrl: image };
  });
};
