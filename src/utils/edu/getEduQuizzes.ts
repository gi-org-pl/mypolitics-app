import { EDU_QUIZZES } from "@/constants/edu";
import { QUIZ_CATALOGUE_DATA } from "@/constants/quiz-catalogue-data";
import type { EduQuizGroup, EduQuizOwn } from "@/types/edu";
import type { QuizCardEntry, QuizCatalogueData } from "@/types/quiz-catalogue";

// The quizzes of one group of the educational section as quiz cards draw
// them, without a category: what the section knows of each, joined to what
// is read from the quiz itself. A quiz whose data is not read yet is left
// out rather than drawn without its pictures.
export const getEduQuizzes = (
  group: EduQuizGroup,
  quizzes: Record<EduQuizGroup, EduQuizOwn[]> = EDU_QUIZZES,
  data: Record<string, QuizCatalogueData> = QUIZ_CATALOGUE_DATA,
): QuizCardEntry[] =>
  quizzes[group].flatMap((quiz) => {
    const quizData = data[quiz.slug];

    return quizData ? [{ ...quizData, ...quiz }] : [];
  });
