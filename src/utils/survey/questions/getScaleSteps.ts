import {
  SURVEY_ANSWER_KINDS,
  SURVEY_SCALE_ANSWER_KINDS,
} from "@/constants/survey";
import type { SurveyAnswerKind, SurveyQuestion } from "@/types/survey";

const STEPS = SURVEY_ANSWER_KINDS.filter((kind) => kind !== "custom");

// The four steps of the scale from for to against, by the identifiers of their
// answers, or nothing when the answers are anything else. Only the texts say
// so, each a known wording, whole: an author can choose the icon of a step for
// an answer of any other sense. An answer more, also one in the middle, makes
// it another set. Neither the order nor the weights tell the sides apart.
export const getScaleSteps = ({
  possibleAnswers,
}: Pick<SurveyQuestion, "possibleAnswers">):
  | ReadonlyMap<string, SurveyAnswerKind>
  | undefined => {
  if (possibleAnswers.length !== STEPS.length) return undefined;

  const steps = new Map(
    possibleAnswers.flatMap(({ id, text }) => {
      const kind = SURVEY_SCALE_ANSWER_KINDS.get(text.trim().toLowerCase());

      return kind ? [[id, kind] as const] : [];
    }),
  );
  const isWhole = new Set(steps.values()).size === STEPS.length;

  return isWhole ? steps : undefined;
};
