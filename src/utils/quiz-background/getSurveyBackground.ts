import type { QuizBackgroundSource } from "@/types/quiz-background";
import type { Survey } from "@/types/survey";
import { getQuizAddress } from "@/utils/quiz-slugs/getQuizAddress";

// What the generated background of a quiz is made from, so that its results
// look like its page: its address and the colours of its orientations.
export const getSurveyBackground = (survey: Survey): QuizBackgroundSource => ({
  slug: getQuizAddress(survey),
  colors: (survey.orientations ?? []).map(({ color }) => color),
});
