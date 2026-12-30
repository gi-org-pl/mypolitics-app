import { SWIPE_ANSWER_OFFER } from "@/constants/survey-swipe";
import type { Survey, SurveyQuestion } from "@/types/survey";
import { isKnowledgeQuiz } from "@/utils/survey/isKnowledgeQuiz";
import { getSwipeAnswers } from "@/utils/survey/swipe/getSwipeAnswers";
import { swipeDemoSeenFlag } from "@/utils/survey/swipe/swipeFlags";
import { useCardSwipe } from "@/utils/survey/swipe/useCardSwipe";

interface AnswerSwipe {
  survey: Survey;
  question?: SurveyQuestion;
  lock: () => void;
  onAnswer: (answerId: string) => void;
}

// Answers the question by the card of the questionnaire swiped to a side,
// where the question has an answer for each. The screen is locked while the
// card flies away, as while a pressed answer is acknowledged.
export const useAnswerSwipe = ({
  survey,
  question,
  lock,
  onAnswer,
}: AnswerSwipe) => {
  const answers =
    question && !isKnowledgeQuiz(survey)
      ? getSwipeAnswers(question)
      : undefined;

  useCardSwipe({
    offer: answers && SWIPE_ANSWER_OFFER,
    onLeave: () => {
      swipeDemoSeenFlag.set(true);
      lock();
    },
    onGone: (direction) => {
      if (answers) onAnswer(answers[direction]);
    },
  });
};
