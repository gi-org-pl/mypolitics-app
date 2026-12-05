import { ANSWER_KIND_STEPS } from "@/constants/quiz-draft";
import type { QuestionDraft } from "@/types/quiz-draft";
import type { SurveyQuestion } from "@/types/survey";
import { getAnswerKind } from "@/utils/survey/questions/getAnswerKind";

import { toConfig } from "./toConfig";
import { toCopies } from "./toCopies";

// One question, read in every language, as a question of the draft. Each
// answer keeps the API's weight exactly - on the answer and on one effect per
// orientation it feeds - and a scale answer gets the step the app reads from
// its text in the default language; any other answer is custom.
export const toDraftQuestion = (
  byLanguage: Readonly<Record<string, SurveyQuestion>>,
  defaultLang: string,
  position: number,
): QuestionDraft => {
  const question = byLanguage[defaultLang];
  const texts = (read: (each: SurveyQuestion) => string | undefined) =>
    Object.fromEntries(
      Object.entries(byLanguage).map(([lang, each]) => [lang, read(each)]),
    );

  return {
    id: question.id,
    kind: "single",
    position,
    categoryId: question.categoryId ?? null,
    config: [],
    copies: [
      ...toCopies(
        "text",
        texts((each) => each.text),
      ),
      ...toCopies(
        "explanation",
        texts((each) => each.explanation),
      ),
    ],
    answers: question.possibleAnswers.map((answer, index) => ({
      id: answer.id,
      position: index,
      effects:
        answer.weight > 0
          ? answer.orientationIds.map((orientationId) => ({
              orientationId,
              weight: answer.weight,
            }))
          : [],
      config: toConfig({
        step: ANSWER_KIND_STEPS[getAnswerKind(question, answer)],
        weight: answer.weight > 0 ? answer.weight : undefined,
      }),
      copies: toCopies(
        "text",
        Object.fromEntries(
          Object.entries(byLanguage).map(([lang, each]) => [
            lang,
            each.possibleAnswers.find(({ id }) => id === answer.id)?.text,
          ]),
        ),
      ),
    })),
  };
};
