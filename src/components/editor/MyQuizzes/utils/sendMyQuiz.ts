import type {
  MyQuiz,
  MyQuizOperations,
  QuizStatusChange,
} from "@/types/my-quizzes";

import {
  type StatusChangeOutcome,
  toStatusChangeOutcome,
} from "./toStatusChangeOutcome";

export interface SendMyQuizContext {
  operations: Pick<
    MyQuizOperations,
    "sendDraft" | "changeStatus" | "checkAccount"
  >;
  record: (quizId: string, change: QuizStatusChange) => void; // the new status of a quiz of the account
}

const send = async (
  quiz: MyQuiz,
  { operations, record }: SendMyQuizContext,
): Promise<StatusChangeOutcome> => {
  if (quiz.source === "device")
    return { outcome: await operations.sendDraft(quiz.id), isStale: false };

  const changed = await operations.changeStatus(quiz.id, "READY_FOR_REVIEW");

  if (changed.ok) record(quiz.id, changed);

  return toStatusChangeOutcome(changed);
};

// Sends one quiz of the author's list for review, wherever it is kept. A
// failure without a reason asks for the account, to tell a quiz that does
// not go through from a connection or a session that is gone.
export const sendMyQuiz = async (
  quiz: MyQuiz,
  context: SendMyQuizContext,
): Promise<StatusChangeOutcome> => {
  const sent = await send(quiz, context).catch(
    (): StatusChangeOutcome => ({ outcome: false, isStale: false }),
  );

  if (sent.outcome !== false) return sent;

  const account = await context.operations.checkAccount();

  return account === "signed-in" ? sent : { ...sent, outcome: account };
};
