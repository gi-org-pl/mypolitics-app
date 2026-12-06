import type { OrientationType } from "@/types/orientation";
import type { QuizCatalogueData } from "@/types/quiz-catalogue";
import type { Survey } from "@/types/survey";
import { getQuizColors } from "@/utils/quiz-background/getQuizColors";

import { getCatalogueOrientations } from "./getCatalogueOrientations";
import { getQuizResultKinds } from "./getQuizResultKinds";

// What is known about a quiz besides its data: when it was first published,
// and the type of orientation its card draws when not its identities.
interface QuizCatalogueSource {
  publishedAt?: string;
  orientationType?: OrientationType;
}

// What a list of quizzes keeps about a quiz, read from the whole quiz: the
// number of questions, the average time and the number of takers when the
// quiz has them, the date it was first published when known, its colours,
// the kinds of result it gives and the orientations its card draws.
export const toQuizCatalogueData = (
  survey: Survey,
  { publishedAt, orientationType }: QuizCatalogueSource = {},
): QuizCatalogueData => ({
  questionCount: survey.questions.length,
  ...(survey.averageFinishTime === undefined
    ? {}
    : { minutes: survey.averageFinishTime }),
  ...(survey.totalSolvedSurveys === undefined
    ? {}
    : { takers: survey.totalSolvedSurveys }),
  ...(publishedAt === undefined ? {} : { publishedAt }),
  colors: getQuizColors(survey.orientations.map(({ color }) => color)),
  resultKinds: getQuizResultKinds(survey.orientations),
  orientations: getCatalogueOrientations(survey.orientations, orientationType),
});
