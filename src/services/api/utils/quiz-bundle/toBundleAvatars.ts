import type { BundleOrientation } from "@/services/api/schemas/quizBundle";
import type { QuizBundleAvatars } from "@/types/quiz-mock";
import { toAvatarString } from "@/utils/avatar/string/toAvatarString";

// The orientations of a bundle with the avatars given for them, each written
// as its avatar string; an orientation is found by its type and its Polish
// name, and every orientation of that name gets the avatar. An orientation
// given none keeps what it has. An avatar for a name the quiz does not have,
// or one that cannot be written, throws: a renamed orientation must not lose
// its avatar unnoticed.
export const toBundleAvatars = (
  orientations: readonly BundleOrientation[],
  avatars: QuizBundleAvatars,
): BundleOrientation[] => {
  const names = new Set(
    orientations.map(({ type, generalName }) => `${type} ${generalName.pl}`),
  );

  for (const [type, byName = {}] of Object.entries(avatars)) {
    for (const [name, avatar] of Object.entries(byName)) {
      if (!names.has(`${type} ${name}`)) {
        throw new Error(`No ${type} orientation named "${name}"`);
      }
      if (toAvatarString(avatar) === undefined) {
        throw new Error(`The avatar of "${name}" cannot be written`);
      }
    }
  }

  return orientations.map((orientation) => {
    const avatar =
      orientation.generalName.pl === undefined
        ? undefined
        : avatars[orientation.type]?.[orientation.generalName.pl];

    return avatar
      ? { ...orientation, avatar: toAvatarString(avatar) }
      : orientation;
  });
};
