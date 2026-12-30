import type { AdminQuizEntry, AdminQuizProject } from "@/types/admin-quizzes";

// The version people know a project by: the live one, or the newest.
export const getProjectFront = ({
  versions,
  liveId,
}: AdminQuizProject): AdminQuizEntry | undefined =>
  versions.find(({ id }) => id === liveId) ?? versions[0];
