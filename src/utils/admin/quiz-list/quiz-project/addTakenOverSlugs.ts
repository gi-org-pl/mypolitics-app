import type { AdminQuizEntry } from "@/types/admin-quizzes";

import { getAdminQuizGaps } from "../getAdminQuizGaps";

// The versions of a project; those that lack an address get the slugs the
// API moves to them from their previous version once they are published.
export const addTakenOverSlugs = (
  versions: readonly AdminQuizEntry[],
): AdminQuizEntry[] =>
  versions.map((version) => {
    if (!getAdminQuizGaps(version).includes("address")) return version;

    const previous = versions.find(
      ({ id }) => id === version.previousVersionId,
    );

    return previous?.slugs.length
      ? { ...version, takenOverSlugs: previous.slugs }
      : version;
  });
