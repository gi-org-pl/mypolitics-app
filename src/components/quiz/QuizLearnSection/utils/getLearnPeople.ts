import { PLACEHOLDER_ORIENTATIONS } from "@/constants/illustration";
import type { Orientation } from "@/types/orientation";
import type { Survey } from "@/types/survey";

// How many people walk the axes of the comparison.
const PEOPLE_COUNT = 3;

// The people of the comparison's illustration: the quiz's first identities
// that are not hidden (the ones the gallery shows) and have a picture,
// filled up with the brand's placeholder people for a quiz with fewer.
export const getLearnPeople = (
  survey: Pick<Survey, "orientations">,
): Orientation[] => {
  const identities = survey.orientations.filter(
    ({ type, isHidden, avatar, imageUrl }) =>
      type === "identity" &&
      !isHidden &&
      (avatar !== undefined || imageUrl !== undefined),
  );
  const placeholders = [
    PLACEHOLDER_ORIENTATIONS.purple,
    PLACEHOLDER_ORIENTATIONS.green,
    PLACEHOLDER_ORIENTATIONS.blue,
  ];

  return [...identities, ...placeholders].slice(0, PEOPLE_COUNT);
};
