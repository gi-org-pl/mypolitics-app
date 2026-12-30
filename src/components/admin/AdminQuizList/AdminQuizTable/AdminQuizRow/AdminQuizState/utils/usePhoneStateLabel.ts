import { useLingui } from "@lingui/react/macro";

import type { AdminQuizEntry } from "@/types/admin-quizzes";

// The status as a phone shows it: what waits has a short name, and a
// published quiz is its icon alone beside the mark of a new version. The
// others keep their names.
export const usePhoneStateLabel = (
  { status, isPublic }: Pick<AdminQuizEntry, "status" | "isPublic">,
  hasNewVersion: boolean,
): string | undefined => {
  const { t } = useLingui();

  if (status === "READY_FOR_REVIEW") return t`Czeka`;

  return status === "PUBLISHED" && isPublic && hasNewVersion ? "" : undefined;
};
