import { useCallback, useMemo, useRef, useState } from "react";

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
  // The list as read: a quiz on screen may show an earlier change already.
  const quizzesRef = useRef(quizzes);
  quizzesRef.current = quizzes;

  const record = useCallback((quizId: string, change: QuizStatusChange) => {
    const read = quizzesRef.current.find(
      ({ source, id }) => source === "account" && id === quizId,
    );

    if (!read) return;

    setOverrides((current) => ({
      ...current,
      [quizId]: { from: read.status, change },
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
