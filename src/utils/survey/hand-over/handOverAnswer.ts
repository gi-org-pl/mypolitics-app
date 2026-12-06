import { getSafeSessionStorage } from "@/utils/storage/getSafeSessionStorage";

import { getHandedOverAnswerKey } from "./getHandedOverAnswerKey";

// Keeps the answer a person gave to the first question of a quiz on another
// page, in the storage of the tab, for the quiz's session to take when it
// opens (`takeHandedOverAnswer`). A later answer replaces an earlier one.
// Where the browser refuses storage the answer is dropped, and the quiz
// starts at its first question as usual.
export const handOverAnswer = (projectId: string, answerId: string): void => {
  getSafeSessionStorage()?.setItem(getHandedOverAnswerKey(projectId), answerId);
};
