import type { MessageDescriptor } from "@lingui/core";

import type { PillTab } from "@/components/shared/PillTabs/PillTabs.types";
import { ADMIN_QUIZ_FILTERS } from "@/constants/admin";
import type { AdminQuizFilter, AdminSurvey } from "@/types/admin";
import { filterAdminSurveys } from "@/utils/admin/quizzes/filterAdminSurveys";

// The filters as tabs, in their order. The tab of what waits for a review
// carries how many quizzes wait, once the list is known.
export const toQuizFilterTabs = (
  surveys: AdminSurvey[] | undefined,
  translate: (label: MessageDescriptor) => string,
): PillTab<AdminQuizFilter>[] =>
  ADMIN_QUIZ_FILTERS.map((filter) => {
    const label = translate(filter.label);

    return {
      value: filter.id,
      label:
        filter.id === "in-review" && surveys
          ? `${label} (${filterAdminSurveys(surveys, filter.id, "").length})`
          : label,
    };
  });
