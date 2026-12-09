import type { AdminQuizFilter, AdminSurvey } from "@/types/admin";
import { containsText } from "@/utils/text/containsText";

import { toAdminQuizStatuses } from "./toAdminQuizStatuses";

// The quizzes of a filter whose title contains the search, in the order of
// the API.
export const filterAdminSurveys = (
  surveys: AdminSurvey[],
  filter: AdminQuizFilter,
  search: string,
): AdminSurvey[] => {
  const statuses = toAdminQuizStatuses(filter);

  return surveys.filter(
    (survey) =>
      statuses.includes(survey.status) && containsText(survey.title, search),
  );
};
