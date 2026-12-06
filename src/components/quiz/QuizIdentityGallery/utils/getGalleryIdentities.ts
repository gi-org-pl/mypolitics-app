import type { Orientation, QuizOrientation } from "@/types/orientation";
import { toDisplayOrientation } from "@/utils/orientation/toDisplayOrientation";

// The identities a quiz can give, in the quiz's order and as a gallery shows
// them: the female and the male form of the name and the avatar in turn,
// starting with the female one, where the identity has both. Hidden ones are
// left out.
export const getGalleryIdentities = (
  orientations: readonly QuizOrientation[],
): Orientation[] =>
  orientations
    .filter(({ type, isHidden }) => type === "identity" && !isHidden)
    .map((orientation, index) =>
      toDisplayOrientation(orientation, index % 2 === 0 ? "female" : "male"),
    );
