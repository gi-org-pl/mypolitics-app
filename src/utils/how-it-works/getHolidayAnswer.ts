import type { HolidayAnswers } from "@/types/how-it-works";
import type { SurveyPossibleAnswer, SurveyQuestion } from "@/types/survey";

// The answer given to a question of the example quiz. None when it was
// skipped or not asked yet.
export const getHolidayAnswer = (
  { id, possibleAnswers }: SurveyQuestion,
  answers: HolidayAnswers,
): SurveyPossibleAnswer | undefined =>
  possibleAnswers.find(
    ({ step }) => step !== undefined && step === answers[id],
  );
