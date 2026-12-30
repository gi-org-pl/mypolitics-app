import type {
  AdminQuizFilters,
  AdminQuizListRow,
  AdminQuizProject,
} from "@/types/admin-quizzes";

import { matchesAdminQuizFilters } from "./matchesAdminQuizFilters";
import { listProjectRepresentatives } from "./quiz-project/listProjectRepresentatives";

// The projects a version of which meets the filters, each with the version
// that stands for it: of those that meet them the live one, or else the one
// that waits for a review, or else the newest.
export const listAdminQuizRows = (
  projects: readonly AdminQuizProject[],
  filters: AdminQuizFilters,
): AdminQuizListRow[] =>
  projects.flatMap((project) => {
    const matching = listProjectRepresentatives(project).filter((version) =>
      matchesAdminQuizFilters(version, filters),
    );
    const front =
      matching.find(({ id }) => id === project.liveId) ??
      matching.find(({ status }) => status === "READY_FOR_REVIEW") ??
      matching.at(0);

    return front ? [{ project, front }] : [];
  });
