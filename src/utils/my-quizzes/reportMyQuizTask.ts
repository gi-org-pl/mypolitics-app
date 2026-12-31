import type { MyQuizTaskKind, MyQuizTaskOutcome } from "@/types/my-quizzes";
import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";

// What analytics is told of a task that worked. Not of `copy`: that task also
// opens a copy that is there already, so the copy is told where it is made.
const REPORTS: Partial<Record<MyQuizTaskKind, () => void>> = {
  "new-version": () =>
    sendPosthogEvent("editor_draft_created", { way: "new-version" }),
  duplicate: () =>
    sendPosthogEvent("editor_draft_created", { way: "duplicate" }),
  export: () => sendFileDownloaded("quiz-draft"),
  send: () => sendPosthogEvent("editor_quiz_sent"),
  withdraw: () => sendPosthogEvent("editor_quiz_withdrawn"),
};

// Tells PostHog how a task on one of the author's quizzes ended: what was
// done, or what did not work and why - never which quiz.
export const reportMyQuizTask = (
  kind: MyQuizTaskKind,
  outcome: MyQuizTaskOutcome,
): void => {
  if (outcome === true) {
    REPORTS[kind]?.();
    return;
  }

  sendPosthogEvent("editor_failed", {
    action: kind,
    reason: outcome || "failed",
  });
};
