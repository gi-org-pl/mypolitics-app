import type {
  MyQuizTaskOutcome,
  QuizStatusChangeResult,
} from "@/types/my-quizzes";

export interface StatusChangeOutcome {
  outcome: MyQuizTaskOutcome;
  isStale: boolean; // the list on screen is out of date
}

// How a status change on the API ended, in the list's words. A quiz whose
// status had already changed counts as done; the list is then out of date,
// as it is when the session has ended.
export const toStatusChangeOutcome = (
  changed: QuizStatusChangeResult,
): StatusChangeOutcome => {
  if (changed.ok) return { outcome: true, isStale: false };

  switch (changed.error) {
    case "conflict":
      return { outcome: true, isStale: true };
    case "signed-out":
      return { outcome: changed.error, isStale: true };
    case "forbidden":
    case "not-ready":
      return { outcome: changed.error, isStale: false };
    default:
      return { outcome: false, isStale: false };
  }
};
