import { getSafeSessionStorage } from "@/utils/storage/getSafeSessionStorage";

import { getHandedOverAnswerKey } from "./getHandedOverAnswerKey";

// The answer handed over to a quiz (`handOverAnswer`), taken once: the record
// is removed as it is read, so a later visit of the quiz finds nothing. A
// quiz without a project, or with nothing handed over, gets nothing.
export const takeHandedOverAnswer = (
  projectId: string | undefined,
): string | undefined => {
  const storage = getSafeSessionStorage();

  if (projectId === undefined || !storage) return undefined;

  const key = getHandedOverAnswerKey(projectId);
  const answerId = storage.getItem(key);

  if (answerId === null) return undefined;

  storage.removeItem(key);

  return answerId || undefined;
};
