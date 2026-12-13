import {
  MIN_ANSWERS_PER_QUESTION,
  QUIZ_DRAFT_LIMITS,
} from "@/constants/quiz-draft";
import type { QuestionDraft, QuizDraftIssue } from "@/types/quiz-draft";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

import { isBlank } from "@/utils/text/isBlank";

// The issues of one question, in the default language: no text, fewer than
// two answers, an answer without text (the questionnaire drops blank
// answers), and too many answers; with no answer that feeds an orientation a
// question only notes it, as the API takes such a question.
export const findQuestionIssues = (
  question: QuestionDraft,
  lang: string,
): QuizDraftIssue[] => {
  const issues: QuizDraftIssue[] = [];
  const at = { tab: "questions" as const, entityId: question.id };

  if (isBlank(readCopy(question.copies, "text", lang, lang))) {
    issues.push({ code: "question.text", blocking: true, ...at });
  }

  if (question.answers.length < MIN_ANSWERS_PER_QUESTION) {
    issues.push({ code: "question.answers", blocking: true, ...at });
  }

  for (const answer of question.answers) {
    if (isBlank(readCopy(answer.copies, "text", lang, lang))) {
      issues.push({
        code: "answer.text",
        blocking: true,
        tab: "questions",
        entityId: answer.id,
      });
    }
  }

  if (
    question.answers.length > 0 &&
    question.answers.every((answer) => answer.effects.length === 0)
  ) {
    issues.push({ code: "question.unmatched", blocking: false, ...at });
  }

  if (question.answers.length > QUIZ_DRAFT_LIMITS.answersPerQuestion) {
    issues.push({ code: "limit.answers", blocking: false, ...at });
  }

  return issues;
};
