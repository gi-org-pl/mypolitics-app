import type { MyQuizGroup } from "@/types/my-quizzes";
import { getMyQuizKey } from "@/utils/my-quizzes/getMyQuizKey";

// Where a version of a quiz stands in the author's list: the card or row of
// a quiz for its newest version, and for an earlier one its line under it, or
// the card again while the lines are closed. Without a version, the list.
export const findMyQuizPlace = (
  list: HTMLElement | null,
  groups: readonly MyQuizGroup[], // as listed
  key?: string,
): HTMLElement | null => {
  if (!list || key === undefined) return list;

  for (const [index, { front, earlier }] of groups.entries()) {
    const entry = list.children[index];
    const place = earlier.findIndex((quiz) => getMyQuizKey(quiz) === key);
    const isHere = place >= 0 || getMyQuizKey(front) === key;

    if (!entry || !isHere) continue;

    return (
      entry.querySelectorAll<HTMLElement>("ul[id] > li")[place] ??
      entry.querySelector<HTMLElement>("article")
    );
  }

  return null;
};
