import { QUIZ_LANDING_LOGOS } from "@/constants/quiz-landing";
import type { QuizLogo } from "@/types/quiz-logo";

import { QUIZ_NAME_FALLBACK } from "../QuizLandingBandTitle/QuizLandingBandTitle.constants";

// The logo a quiz's landing page shows in place of its name: the one its own
// data names (`readQuizLogoUrl`), otherwise the one the app keeps for a few
// quizzes whose data has no usable logo yet, whatever the letter case of the
// slug; nothing for a quiz without one.
export const getQuizLogo = (
  slug: string,
  logoUrl?: string,
): QuizLogo | undefined => {
  if (logoUrl !== undefined) return { url: logoUrl, name: QUIZ_NAME_FALLBACK };

  const key = slug.toLowerCase();

  return Object.hasOwn(QUIZ_LANDING_LOGOS, key)
    ? QUIZ_LANDING_LOGOS[key]
    : undefined;
};
