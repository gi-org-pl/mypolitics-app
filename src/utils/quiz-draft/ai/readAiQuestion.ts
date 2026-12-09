import { AI_DEFAULT_KINDS } from "@/constants/ai-authoring";
import { QUESTION_KINDS } from "@/constants/quiz-draft";
import type { AiReplyContext } from "@/types/ai-authoring";
import type { AnswerDraft, QuestionDraft } from "@/types/quiz-draft";

import { mapAiRef } from "./mapAiRef";
import { quoteReplyValue } from "./quoteReplyValue";
import { readAiChoice } from "./readAiChoice";
import { readAiItem } from "./readAiItem";
import { readAiKeys } from "./readAiKeys";
import { readAiQuizAnswer } from "./readAiQuizAnswer";

// A question of a reply as a question of the draft, with its answers in the
// order the reply gives them.
export const readAiQuestion = (
  item: unknown,
  index: number,
  context: AiReplyContext,
): QuestionDraft | undefined => {
  const place = { list: "questions" as const, index };
  const question = readAiItem(item, place, context.problems);

  if (!question) return undefined;

  const answers = question.answers ?? [];

  if (!Array.isArray(answers)) {
    context.problems.push({
      code: "invalid-field",
      place,
      field: "answers",
      value: quoteReplyValue(answers),
    });
  }

  return {
    id: context.createId(),
    kind: readAiChoice(
      question.kind,
      Object.keys(QUESTION_KINDS),
      AI_DEFAULT_KINDS.question,
      { place, field: "kind" },
      context.problems,
    ),
    position: index,
    categoryId: mapAiRef(
      question.categoryId,
      context.ids.categories,
      "unknown-category",
      { place, field: "categoryId" },
      context.problems,
    ),
    answers: (Array.isArray(answers) ? answers : [])
      .map((answer, answerIndex) =>
        readAiQuizAnswer(answer, answerIndex, index, context),
      )
      .filter((answer): answer is AnswerDraft => answer !== undefined),
    ...readAiKeys("question", question, place, context),
  };
};
