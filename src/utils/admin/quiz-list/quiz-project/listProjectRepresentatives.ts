import type { AdminQuizEntry, AdminQuizProject } from "@/types/admin-quizzes";

// The versions that can stand for a project in the list. One a newer version
// replaced stands for it only when there is no other, so a live project does
// not come up among the closed ones.
export const listProjectRepresentatives = ({
  versions,
  liveId,
}: AdminQuizProject): AdminQuizEntry[] => {
  const current = versions.filter(
    ({ id, status }) =>
      status !== "NEWER_VERSION_PUBLISHED" &&
      (status !== "PUBLISHED" || id === liveId),
  );

  return current.length > 0 ? current : versions;
};
