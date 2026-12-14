import type { QuestionDraft, QuizDraft } from "@/types/quiz-draft";
import type {
  ApiQuestionRequest,
  SurveyApiFeatures,
} from "@/types/survey-publish";
import { getAnswerWeight } from "@/utils/quiz-draft/answers/getAnswerWeight";
import { isCustomAnswer } from "@/utils/quiz-draft/answers/isCustomAnswer";

import { hasText } from "./hasText";
import { readAnswerText } from "./readAnswerText";
import { readFilledText } from "./readFilledText";
import { toEditorKeys } from "./toEditorKeys";
import { toTranslatableText } from "./toTranslatableText";

// The keys sent in fields of their own.
const COVERED_QUESTION_KEYS = { copies: ["text", "explanation"] };
const COVERED_ANSWER_KEYS = { config: ["weight"], copies: ["text"] };

// A question as the API takes it, without the id the API's version gets when
// it is sent. It is a scale question only when every answer has a step, as
// the app reads it (`toAppQuestion`). An API with the editor's lists
// (`features`) keeps each answer's step in its list and its own text; for any
// other, a stepped answer carries its step's wording, the only way the step
// survives there. An answer counts with its own weight for every orientation
// it feeds: the API holds one weight per answer.
export const toQuestionRequest = (
  question: QuestionDraft,
  languages: QuizDraft["languages"],
  withCategory: boolean,
  features: SurveyApiFeatures,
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
    ...(features.editorKeys
      ? toEditorKeys(question, COVERED_QUESTION_KEYS)
      : {}),
    possibleAnswers: question.answers.map((answer) => ({
      text: toTranslatableText(supported, (lang) =>
        readAnswerText(
          answer,
          lang,
          languages.default,
          isScale && !features.editorKeys,
        ),
      ),
      weight: getAnswerWeight(answer),
      orientationIds: [
        ...new Set(answer.effects.map(({ orientationId }) => orientationId)),
      ],
      ...(features.editorKeys ? toEditorKeys(answer, COVERED_ANSWER_KEYS) : {}),
    })),
  };
};
