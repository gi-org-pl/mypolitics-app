import { ADMIN_QUIZ_FILTERS } from "@/constants/admin";
import type { AdminQuizFilter, AdminSurvey } from "@/types/admin";
import { containsText } from "@/utils/text/containsText";

// The quizzes of a filter whose title contains the search, in the order of
// the API.
export const filterAdminSurveys = (
  surveys: AdminSurvey[],
  filter: AdminQuizFilter,
  search: string,
): AdminSurvey[] => {
  const statuses =
    ADMIN_QUIZ_FILTERS.find((entry) => entry.id === filter)?.statuses ?? [];

  return surveys.filter(
    (survey) =>
      statuses.includes(survey.status) && containsText(survey.title, search),
  );
};
