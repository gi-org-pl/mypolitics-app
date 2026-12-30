import type { AdminQuizEntry } from "@/types/admin-quizzes";

import type { AdminQuizPeopleProps } from "../AdminQuizPeople/AdminQuizPeople.types";

// Who the row names: the account that sent the quiz, or myPolitics for a
// quiz of its own that no account sent. Nobody while the name is not known.
export const toAdminQuizPeople = (
  { type, ownerAccountId }: Pick<AdminQuizEntry, "type" | "ownerAccountId">,
  senders?: ReadonlyMap<string, string>,
): AdminQuizPeopleProps | undefined => {
  if (!senders) return undefined;

  if (!ownerAccountId)
    return type === "OFFICIAL"
      ? { names: ["myPolitics"], isSender: true }
      : undefined;

  const name = senders.get(ownerAccountId);

  return name === undefined ? undefined : { names: [name], isSender: true };
};
