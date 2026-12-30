import { i18n } from "@lingui/core";

import { EXAMPLE_HOLIDAY_ANSWERS } from "@/constants/how-it-works";
import type { HolidayAnswers } from "@/types/how-it-works";
import { getHolidayResult } from "@/utils/how-it-works/getHolidayResult";
import { toHolidayQuiz } from "@/utils/how-it-works/toHolidayQuiz";

// The example quiz of the page about the algorithm with a set of answers and
// their result, for the tests of its scenes.
export const createHolidayExample = (
  answers: HolidayAnswers = EXAMPLE_HOLIDAY_ANSWERS,
) => {
  const quiz = toHolidayQuiz(i18n);

  return { quiz, answers, result: getHolidayResult(quiz, answers) };
};
