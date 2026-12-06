import type { I18n } from "@lingui/core";

import type { HomeQuiz } from "@/types/home";
import type { Survey } from "@/types/survey";

// A quiz the app holds no data for yet, as a landing page can show it: what
// the home page knows of it - its name - and nothing to answer or to draw.
export const toHomeQuizSurvey = (quiz: HomeQuiz, i18n: I18n): Survey => ({
  id: quiz.id,
  name: i18n._(quiz.name),
  isOfficial: true,
  supportedLanguages: [],
  orientations: [],
  categories: [],
  axes: [],
  questions: [],
  resultModules: [],
});
