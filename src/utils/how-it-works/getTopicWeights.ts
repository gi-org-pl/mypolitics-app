import { WEIGHT_EXAMPLE_STEP } from "@/constants/how-it-works";
import type { HolidayQuiz, TopicWeight } from "@/types/how-it-works";

import { getHolidayAnswer } from "./getHolidayAnswer";
import { getHolidayResult } from "./getHolidayResult";

// What a strong answer to the first question of each topic gives, with the
// picked topics important: the points of the real calculation.
export const getTopicWeights = (
  quiz: HolidayQuiz,
  importantIds: readonly string[],
): TopicWeight[] =>
  quiz.categories.flatMap(({ id, name = "", weight }) => {
    const question = quiz.questions.find(({ categoryId }) => categoryId === id);
    if (!question) return [];

    const answers = { [question.id]: WEIGHT_EXAMPLE_STEP };
    const answer = getHolidayAnswer(question, answers);
    if (!answer) return [];

    const [orientationId] = answer.orientationIds;
    const isImportant = importantIds.includes(id);
    const plain = getHolidayResult(quiz, answers)[orientationId];
    const weighted = getHolidayResult(quiz, answers, [id])[orientationId];

    return [
      {
        id,
        name,
        weight,
        isImportant,
        question: question.text,
        answer,
        orientation: plain.orientation,
        points: isImportant ? weighted.points : plain.points,
        mostPoints: weighted.points,
      },
    ];
  });
