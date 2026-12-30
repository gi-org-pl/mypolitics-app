import { MY_QUIZ_SENDABLE_STATUSES } from "@/constants/my-quizzes";
import type { MyQuiz, MyQuizDraftCheck } from "@/types/my-quizzes";

// Whether a quiz can be picked for a batch of sends: a draft, or one sent
// back, with nothing left to complete or to choose in the editor. A draft
// of the account has no check here - only the API knows what it lacks.
export const canChooseToSend = (
  { status }: Pick<MyQuiz, "status">,
  check: MyQuizDraftCheck | undefined,
): boolean =>
  MY_QUIZ_SENDABLE_STATUSES.includes(status) &&
  !check?.blockingCount &&
  !check?.needsChoice;
