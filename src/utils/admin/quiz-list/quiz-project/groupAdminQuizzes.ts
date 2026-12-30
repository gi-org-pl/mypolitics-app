import type { AdminQuizEntry, AdminQuizProject } from "@/types/admin-quizzes";
import { findLiveVersionId } from "@/utils/admin/quizzes/quiz-versions/findLiveVersionId";
import { getProjectKeys } from "@/utils/quiz-versions/getProjectKeys";

import { addTakenOverSlugs } from "./addTakenOverSlugs";

// The quizzes as projects, each with its versions, the newest first. Solves
// are counted for a whole project, so they are never added up.
export const groupAdminQuizzes = (
  quizzes: readonly AdminQuizEntry[],
): AdminQuizProject[] => {
  const keys = getProjectKeys(quizzes);
  const groups = new Map<string, AdminQuizEntry[]>();

  for (const quiz of quizzes) {
    const key = keys.get(quiz.id) ?? quiz.id;

    groups.set(key, [...(groups.get(key) ?? []), quiz]);
  }

  return [...groups].map(([key, group]) => {
    const versions = addTakenOverSlugs(group).sort(
      (first, second) =>
        Date.parse(second.createdAt) - Date.parse(first.createdAt),
    );
    const liveId = findLiveVersionId(versions);
    const takers = versions.flatMap(({ card }) => card?.takers ?? []);

    return {
      key,
      versions,
      ...(liveId !== undefined && { liveId }),
      hasNewVersion:
        liveId !== undefined &&
        versions.some(({ status }) => status === "READY_FOR_REVIEW"),
      ...(takers.length > 0 && { takers: Math.max(...takers) }),
    };
  });
};
