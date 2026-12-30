import type {
  HolidayAnswers,
  HolidayQuiz,
  TopicShare,
} from "@/types/how-it-works";
import { getHolidayResult } from "./getHolidayResult";

// What each topic gives an orientation: the result of the example quiz with
// the questions of that topic alone, and the room it takes in the whole one.
export const getTopicShares = (
  quiz: HolidayQuiz,
  answers: HolidayAnswers,
  prioritizedCategoryIds: string[],
  orientationId: string,
): TopicShare[] => {
  const { maximum: total } = getHolidayResult(
    quiz,
    answers,
    prioritizedCategoryIds,
  )[orientationId];

  return quiz.categories.map(({ id, name = "" }) => {
    const { maximum, value } = getHolidayResult(
      {
        ...quiz,
        questions: quiz.questions.filter(({ categoryId }) => categoryId === id),
      },
      answers,
      prioritizedCategoryIds,
    )[orientationId];

    return { id, name, room: (maximum / total) * 100, value };
  });
};
