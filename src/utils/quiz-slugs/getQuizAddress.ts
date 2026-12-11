import type { Survey } from "@/types/survey";
import { getQuizSlug } from "@/utils/survey/getQuizSlug";

// What the pages of a quiz are found at (`/quizzes/<address>`,
// `/surveys/<address>`): a quiz of myPolitics by the slug the app keeps for
// its project, nothing when the app keeps none; a quiz of the community by
// its main slug - the first a reviewer gave it - and by its identifier while
// it has none.
export const getQuizAddress = (
  survey: Pick<Survey, "id" | "isOfficial" | "projectId" | "slugs">,
): string | undefined =>
  survey.isOfficial
    ? getQuizSlug(survey.projectId)
    : (survey.slugs?.[0] ?? survey.id);
