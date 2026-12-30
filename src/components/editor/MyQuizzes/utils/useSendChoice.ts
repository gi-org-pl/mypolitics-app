import { useCallback, useState } from "react";

import type { MyQuiz, MyQuizDraftCheck } from "@/types/my-quizzes";
import { getMyQuizKey } from "@/utils/my-quizzes/getMyQuizKey";

import { canChooseToSend } from "./canChooseToSend";

// The quizzes ticked for a batch of sends, out of the ones on the list. A
// quiz sent back is left out of "all": nothing tells whether it changed since
// the review, so the author ticks it by hand - and it counts in the total
// only then.
export const useSendChoice = (
  quizzes: readonly MyQuiz[],
  checks: Readonly<Record<string, MyQuizDraftCheck>>,
) => {
  const [ticked, setTicked] = useState<readonly string[]>([]);
  const choosable = quizzes.filter((quiz) =>
    canChooseToSend(quiz, checks[getMyQuizKey(quiz)]),
  );
  const chosen = choosable.filter((quiz) =>
    ticked.includes(getMyQuizKey(quiz)),
  );
  const all = choosable.filter(({ status }) => status !== "returned");
  const allKeys = all.map(getMyQuizKey);
  const isAllChosen =
    all.length > 0 && allKeys.every((key) => ticked.includes(key));

  const untick = useCallback(
    (keys: readonly string[]) =>
      setTicked((current) => current.filter((key) => !keys.includes(key))),
    [],
  );
  const clear = useCallback(() => setTicked([]), []);

  return {
    chosen,
    total: new Set([...all, ...chosen]).size,
    hasAll: all.length > 0,
    isAllChosen,
    toggle: (key: string) =>
      setTicked((current) =>
        current.includes(key)
          ? current.filter((each) => each !== key)
          : [...current, key],
      ),
    toggleAll: () =>
      isAllChosen
        ? untick(allKeys)
        : setTicked((current) => [...new Set([...current, ...allKeys])]),
    untick,
    clear,
  };
};
