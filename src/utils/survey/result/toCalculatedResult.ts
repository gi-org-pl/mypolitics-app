import { readResultScores } from "@/services/api/utils/result/readResultScores";
import type { Survey, SurveyResult } from "@/types/survey";

// A result with its scores. One the API calculated is as it was; one the API
// only stored is calculated here, and read the way the API's own numbers are.
// The calculation is loaded when it is needed, which is seldom.
//
// A result that cannot be calculated - it belongs to another quiz, or its
// answers are not of this one - stays as it was: not calculated.
export const toCalculatedResult = async (
  result: SurveyResult,
  survey: Survey,
): Promise<SurveyResult> => {
  if (result.isCalculated || result.surveyId !== survey.id) return result;

  try {
    const { calculateResult } = await import("./calculateResult");
    const { orientations } = calculateResult(survey, result);

    return {
      ...result,
      isCalculated: true,
      scores: readResultScores(orientations),
    };
  } catch {
    return result;
  }
};
