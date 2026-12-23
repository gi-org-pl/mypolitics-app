import type { Survey } from "@/types/survey";
import { getQuizSlug } from "@/utils/survey/getQuizSlug";

// What the pages of a quiz are found at (`/quizzes/<address>`,
// `/surveys/<address>`): its main slug - the first a reviewer gave it. While
// it has none, a quiz of myPolitics is at the slug the app keeps for its
// project, and at no address when the app keeps none; a quiz of the community
// is at its identifier. A version a newer one replaced is at the address of the
// newer one, when that was read.
export const getQuizAddress = ({
  address,
  id,
  isOfficial,
  projectId,
  slugs,
}: Pick<Survey, "address" | "id" | "isOfficial" | "projectId" | "slugs">):
  | string
  | undefined =>
  address ?? slugs?.[0] ?? (isOfficial ? getQuizSlug(projectId) : id);
