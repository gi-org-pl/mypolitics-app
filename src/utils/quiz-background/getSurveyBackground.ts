import type { QuizBackgroundSource } from "@/types/quiz-background";
import type { Survey } from "@/types/survey";
import { getQuizAddress } from "@/utils/quiz-slugs/getQuizAddress";
import { getQuizSlug } from "@/utils/survey/getQuizSlug";

// What the generated background of a quiz is made from, so that its results
// look like its page, which reads the slug in the same order: the one the app
// keeps for its project, whatever the type of the quiz, then its address, then
// its identifier. The colours are those of its orientations.
export const getSurveyBackground = (survey: Survey): QuizBackgroundSource => ({
  slug: getQuizSlug(survey.projectId) ?? getQuizAddress(survey) ?? survey.id,
  colors: (survey.orientations ?? []).map(({ color }) => color),
});
