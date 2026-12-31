import {
  MY_QUIZ_FAILURE_MESSAGES,
  MY_QUIZ_FAILURE_REASON_MESSAGES,
} from "@/constants/my-quizzes";
import type { MyQuizFailure } from "@/types/my-quizzes";

// What the author is told about a task that did not work: why, when there is
// more to say than that it did not.
export const getMyQuizFailureMessage = ({
  kind,
  reason,
}: Pick<MyQuizFailure, "kind" | "reason">) =>
  (reason && MY_QUIZ_FAILURE_REASON_MESSAGES[kind]?.[reason]) ??
  MY_QUIZ_FAILURE_MESSAGES[kind];
