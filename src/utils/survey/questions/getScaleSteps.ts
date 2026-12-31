import {
  SURVEY_ANSWER_KINDS,
  SURVEY_SCALE_ANSWER_KINDS,
} from "@/constants/survey";
import type { SurveyAnswerKind, SurveyQuestion } from "@/types/survey";

const STEPS = SURVEY_ANSWER_KINDS.filter((kind) => kind !== "custom");

// The answers that are the four steps of the scale from for to against, by
// their identifiers, or nothing when the question is not certain to have one.
// The icons chosen for the answers say so; where none is chosen, their texts
// do, when each is a known wording, whole. Neither the order of the answers nor
// their weights tell the sides apart. Each step has to be there exactly once;
// an answer beside them - a middle one - is no step.
export const getScaleSteps = ({
  possibleAnswers,
}: Pick<SurveyQuestion, "possibleAnswers">):
  | ReadonlyMap<string, SurveyAnswerKind>
  | undefined => {
  const hasIcons = possibleAnswers.some(({ step }) => step);
  const steps = possibleAnswers.flatMap(({ id, step, text }) => {
    const kind = hasIcons
      ? step
      : SURVEY_SCALE_ANSWER_KINDS.get(text.trim().toLowerCase());

    return kind ? [[id, kind] as const] : [];
  });
  const isWhole = STEPS.every(
    (each) => steps.filter(([, kind]) => kind === each).length === 1,
  );

  return isWhole ? new Map(steps) : undefined;
};
