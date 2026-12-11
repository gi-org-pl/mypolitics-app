import { getSurvey } from "@/services/api/client/getSurvey";
import type { SurveyLoadState } from "@/types/survey";
import { isAppQuizSlug } from "@/utils/quiz-slugs/isAppQuizSlug";
import { isQuizAddress } from "@/utils/quiz-slugs/isQuizAddress";

import { getProjectId } from "./getProjectId";
import { useSurvey } from "./useSurvey";

// The quiz the questionnaire at /surveys/:slug is taken in: a quiz of the
// app by the project it keeps for the slug; otherwise a quiz of the
// community, read from the API by the slug or the identifier in the address
// (#837). A slug of the app's own quizzes without a project (the home page,
// the temporary quiz data) and an address that can name no quiz
// (`isQuizAddress`) are not asked for: they are not found.
export const useQuizSurvey = (
  slug?: string,
): { load: SurveyLoadState; retry: () => void } => {
  const projectId = getProjectId(slug);
  const isCommunity =
    projectId === undefined &&
    slug !== undefined &&
    !isAppQuizSlug(slug) &&
    isQuizAddress(slug);
  const official = useSurvey(projectId);
  const community = useSurvey(isCommunity ? slug : undefined, getSurvey);

  return projectId === undefined ? community : official;
};
