import type { I18n } from "@lingui/core";

import { QUIZ_DRAFT_ISSUE_MESSAGES } from "@/constants/quiz-draft";
import type { QuizDraftIssue } from "@/types/quiz-draft";

import { QUESTION_CARD_ISSUE_CODES } from "../EditorQuestionsTab.constants";

// The messages each question's card shows on its red band, by question id:
// the question's own items of "Do uzupełnienia", in their order.
export const toQuestionIssues = (
  issues: readonly QuizDraftIssue[],
  i18n: I18n,
): ReadonlyMap<string, string[]> => {
  const messages = new Map<string, string[]>();

  for (const { code, entityId } of issues) {
    if (
      entityId === undefined ||
      !(QUESTION_CARD_ISSUE_CODES as readonly string[]).includes(code)
    ) {
      continue;
    }

    messages.set(entityId, [
      ...(messages.get(entityId) ?? []),
      i18n._(QUIZ_DRAFT_ISSUE_MESSAGES[code]),
    ]);
  }

  return messages;
};
