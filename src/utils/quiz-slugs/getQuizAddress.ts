import type { Survey } from "@/types/survey";

// What the pages of a quiz are found at (`/quizzes/<address>`,
// `/surveys/<address>`): its main slug - the first a reviewer gave it - or its
// identifier while it has none. A version a newer one replaced is at the
// address of the newer one, when that was read.
export const getQuizAddress = ({
  address,
  id,
  slugs,
}: Pick<Survey, "address" | "id" | "slugs">): string =>
  address ?? slugs?.[0] ?? id;
