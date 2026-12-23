import { STEP_ANSWER_KINDS } from "@/constants/quiz-draft";
import type { QuestionDraft } from "@/types/quiz-draft";
import type { SurveyQuestion } from "@/types/survey";
import { getAnswerWeight } from "@/utils/quiz-draft/answers/getAnswerWeight";
import { isCustomAnswer } from "@/utils/quiz-draft/answers/isCustomAnswer";

import { readSetting } from "./readSetting";
import { readText } from "./readText";

// A question of the draft as the app's question, in one language. It is a
// scale question when every answer has a step, and each scale answer carries
// its step, so the answer model never has to guess it from the text. An
// answer's weight is its own; the app scores one weight per answer.
export const toAppQuestion = (
  question: QuestionDraft,
  lang: string,
  defaultLang: string,
): SurveyQuestion => ({
  id: question.id,
  categoryId: question.categoryId ?? undefined,
  text: readText(question.copies, "text", lang, defaultLang) ?? "",
  explanation: readText(question.copies, "explanation", lang, defaultLang),
  answerType:
    question.answers.length > 0 &&
    question.answers.every((answer) => !isCustomAnswer(answer))
      ? "agree-or-disagree"
      : "one-of-many",
  possibleAnswers: question.answers.map((answer) => {
    const step = readSetting<string>(answer.config, "step", "string");

    return {
      id: answer.id,
      text: readText(answer.copies, "text", lang, defaultLang) ?? "",
      weight: getAnswerWeight(answer),
      orientationIds: answer.effects.map(({ orientationId }) => orientationId),
      step:
        step !== undefined && Object.hasOwn(STEP_ANSWER_KINDS, step)
          ? STEP_ANSWER_KINDS[step]
          : undefined,
    };
  }),
});
