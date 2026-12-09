import type { QuestionDraft, QuizDraft } from "@/types/quiz-draft";
import type { ApiQuestionRequest } from "@/types/survey-publish";
import { getAnswerWeight } from "@/utils/quiz-draft/answers/getAnswerWeight";
import { isCustomAnswer } from "@/utils/quiz-draft/answers/isCustomAnswer";

import { hasText } from "./hasText";
import { readAnswerText } from "./readAnswerText";
import { readFilledText } from "./readFilledText";
import { toTranslatableText } from "./toTranslatableText";

// A question as the API takes it, without the id the API's version gets when
// it is sent. It is a scale question only when every answer has a step, as
// the app reads it (`toAppQuestion`); its answers then carry their steps'
// wordings, the only way the step survives. An answer counts with its own weight for
// every orientation it feeds: the API holds one weight per answer.
export const toQuestionRequest = (
  question: QuestionDraft,
  languages: QuizDraft["languages"],
  withCategory: boolean,
): Omit<ApiQuestionRequest, "id"> => {
  const { supported } = languages;
  const text = (key: string) => (lang: string) =>
    readFilledText(question.copies, key, lang, languages.default);
  const isScale =
    question.answers.length > 0 &&
    question.answers.every((answer) => !isCustomAnswer(answer));

  return {
    ...(withCategory && question.categoryId !== null
      ? { categoryId: question.categoryId }
      : {}),
    text: toTranslatableText(supported, text("text")),
    ...(hasText(question.copies, "explanation")
      ? { explanation: toTranslatableText(supported, text("explanation")) }
      : {}),
    answerType: isScale ? "AGREE_OR_DISAGREE" : "ONE_OF_MANY",
    possibleAnswers: question.answers.map((answer) => ({
      text: toTranslatableText(supported, (lang) =>
        readAnswerText(answer, lang, languages.default, isScale),
      ),
      weight: getAnswerWeight(answer),
      orientationIds: [
        ...new Set(answer.effects.map(({ orientationId }) => orientationId)),
      ],
    })),
  };
};
