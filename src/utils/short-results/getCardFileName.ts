import type { Survey } from "@/types/survey";
import { toSlug } from "@/utils/text/toSlug";

const SITE = "mypolitics"; // a quiz with the name of the site does not repeat it

// The name of the picture of a card. It names the quiz and nothing of the
// result: a file name is seen by others more easily than the picture.
export const getCardFileName = ({
  slugs,
  name,
}: Pick<Survey, "slugs" | "name">): string => {
  const quiz = slugs?.[0] || toSlug(name ?? "");

  return quiz && quiz !== SITE ? `${SITE}-${quiz}.png` : `${SITE}.png`;
};
