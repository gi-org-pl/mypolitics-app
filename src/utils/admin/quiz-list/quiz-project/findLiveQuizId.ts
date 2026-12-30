import type { AdminQuizEntry } from "@/types/admin-quizzes";

// The version people take: the newest published one that no other published
// one was made from. An old project can have several published versions.
export const findLiveQuizId = (
  versions: readonly AdminQuizEntry[], // newest first
): string | undefined => {
  const published = versions.filter(({ status }) => status === "PUBLISHED");
  const replaced = new Set(
    published.map(({ previousVersionId }) => previousVersionId),
  );

  return published.find(({ id }) => !replaced.has(id))?.id;
};
