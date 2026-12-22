import type { OrientationType, QuizOrientation } from "@/types/orientation";
import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";
import { toDisplayOrientation } from "@/utils/orientation/toDisplayOrientation";
import { toCacheableImageUrl } from "@/utils/url/toCacheableImageUrl";

export const CATALOGUE_ORIENTATION_LIMIT = 16;

// The orientations a card of the quiz draws: those of the type asked for
// (identities by default - what a quiz with identities is about) when the
// quiz has any, otherwise all of them; only those shown to a person, in the
// quiz's order, at most 16. They alternate their female and male forms, as
// the quiz's own gallery shows identities. An image address loses the
// timestamp the old site put in its query, so a picture is fetched once; an
// orientation with an avatar and no image is drawn by its avatar.
export const getCatalogueOrientations = (
  orientations: readonly QuizOrientation[],
  type: OrientationType = "identity",
): QuizCatalogueOrientation[] => {
  const shown = orientations.filter(({ isHidden }) => isHidden !== true);
  const ofType = shown.filter((orientation) => orientation.type === type);
  const chosen = ofType.length > 0 ? ofType : shown;

  return chosen
    .slice(0, CATALOGUE_ORIENTATION_LIMIT)
    .map((orientation, index) => {
      const { name, color, imageUrl, avatar } = toDisplayOrientation(
        orientation,
        index % 2 === 0 ? "female" : "male",
      );

      return {
        name: name ?? "",
        ...(color === undefined ? {} : { color }),
        ...(imageUrl === undefined
          ? {}
          : { imageUrl: toCacheableImageUrl(imageUrl) }),
        ...(imageUrl === undefined && avatar !== undefined ? { avatar } : {}),
      };
    });
};
