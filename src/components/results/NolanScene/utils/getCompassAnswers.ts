import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { getContributionPath } from "@/utils/compass/contributions/getContributionPath";
import type { ResultSource } from "@/utils/module-scene/resultSourceContext";
import { getResultQuestions } from "@/utils/result-modules/getResultQuestions";
import { getAnswerKind } from "@/utils/survey/questions/getAnswerKind";

import type { CompassAnswer } from "../NolanScene.types";

// The questions that count for a compass and what each did to the place on
// it, the strongest move first. None where the compass is an example, or the
// result was saved without its answers. A quiz can have several compasses,
// so only the axes of this one count.
export const getCompassAnswers = (
  source: ResultSource | null,
  {
    horizontal,
    vertical,
  }: Pick<ResolvedModuleOf<"nolan_chart">, "horizontal" | "vertical">,
): CompassAnswer[] => {
  if (!source?.result.answers.length) return [];

  const { survey, result } = source;
  const questions = getResultQuestions(survey, result.answers);
  const axes = survey.axes.filter(
    ({ id }) => id === horizontal.id || id === vertical.id,
  );
  const path = getContributionPath(
    { ...survey, axes },
    questions,
    result.prioritizedCategoryIds ?? [],
  );
  const steps = new Map(path?.map((step) => [step.questionId, step]));

  return questions
    .flatMap(({ question, answer }) => {
      const step = steps.get(question.id);

      return step?.feedsCompass
        ? [
            {
              questionId: question.id,
              categoryId: question.categoryId,
              thesis: question.text,
              answer: answer?.text,
              kind: answer && getAnswerKind(question, answer),
              move: step.move,
            },
          ]
        : [];
    })
    .sort(
      (one, other) =>
        Math.hypot(other.move.x, other.move.y) -
        Math.hypot(one.move.x, one.move.y),
    );
};
