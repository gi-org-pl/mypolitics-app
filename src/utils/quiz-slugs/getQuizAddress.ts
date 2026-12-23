import type { Survey } from "@/types/survey";
import { getQuizSlug } from "@/utils/survey/getQuizSlug";

// What the pages of a quiz are found at (`/quizzes/<address>`,
// `/surveys/<address>`): its main slug - the first a reviewer gave it. While
// it has none, a quiz of myPolitics is at the slug the app keeps for its
// project, and at no address when the app keeps none; a quiz of the community
// is at its identifier.
export const getQuizAddress = ({
  id,
  isOfficial,
  projectId,
  slugs,
}: Pick<Survey, "id" | "isOfficial" | "projectId" | "slugs">):
  | string
  | undefined => slugs?.[0] ?? (isOfficial ? getQuizSlug(projectId) : id);
