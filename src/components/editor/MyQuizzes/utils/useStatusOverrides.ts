import { useCallback, useMemo, useState } from "react";

import type {
  MyQuiz,
  MyQuizStatus,
  QuizStatusChange,
} from "@/types/my-quizzes";
import { applyQuizStatusChange } from "@/utils/my-quizzes/applyQuizStatusChange";

interface StatusOverride {
  from: MyQuizStatus; // the status the list had when the change was made
  change: QuizStatusChange;
}

// The account's quizzes as the owner's own status changes left them: the
// list is read once, so a quiz sent for review or taken back shows its new
// status in place. A change counts only while the list still has the status
// it was made from - once the list is read again, the API's word wins.
export const useStatusOverrides = (quizzes: MyQuiz[]) => {
  const [overrides, setOverrides] = useState<Record<string, StatusOverride>>(
    {},
  );

  const record = useCallback((quiz: MyQuiz, change: QuizStatusChange) => {
    setOverrides((current) => ({
      ...current,
      [quiz.id]: { from: quiz.status, change },
    }));
  }, []);

  const changed = useMemo(
    () =>
      quizzes.map((quiz) => {
        const override =
          quiz.source === "account" ? overrides[quiz.id] : undefined;

        return override && override.from === quiz.status
          ? applyQuizStatusChange(quiz, override.change)
          : quiz;
      }),
    [quizzes, overrides],
  );

  return { quizzes: changed, record };
};
