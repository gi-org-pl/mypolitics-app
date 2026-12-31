import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import type { SurveyPhaseContentProps } from "@/types/survey";
import { getCurrentQuestion } from "@/utils/survey/questions/getCurrentQuestion";

import { SurveyQuestionnaireAnswers } from "./SurveyQuestionnaireAnswers/SurveyQuestionnaireAnswers";
import { SurveyQuestionSlide } from "./SurveyQuestionSlide/SurveyQuestionSlide";
import { useAnswerSwipe } from "./utils/useAnswerSwipe";
import { useAnswerWayReport } from "./utils/useAnswerWayReport";
import { useHeldExplanation } from "./utils/useHeldExplanation";
import { useQuestionActions } from "./utils/useQuestionActions";

// The second phase: the current question and its answers. The screen is
// locked at the press of an answer, because the answer itself is recorded
// only when its acknowledgement has played. A done question is timed, and may
// be followed by a checkpoint card: both are the actions' to see to. In a quiz
// that checks knowledge a question with an explanation stays on screen when it
// is answered: the explanation unfolds, and the taker goes on
// (`useHeldExplanation`). A question with the four steps of the scale is also
// answered by swiping the card (`useAnswerSwipe`), unless it stays: the card
// flies away with the answer.
export const SurveyQuestionnaireQuestions = ({
  survey,
  session,
  lock,
  onQuestionsDone,
}: SurveyPhaseContentProps) => {
  const { answer, skip } = useQuestionActions(survey, session, onQuestionsDone);
  const question = getCurrentQuestion(survey, session.session);
  const { isHeld, givenAnswerId, give } = useHeldExplanation(
    survey,
    session.session,
    question,
  );

  const reportWay = useAnswerWayReport(survey, session.session);

  useAnswerSwipe({
    question: isHeld ? undefined : question,
    lock: () => {
      lock();
      reportWay("swipe");
    },
    onAnswer: answer,
  });

  if (!question) return null;

  const isGiven = givenAnswerId !== undefined;

  // The phase stays mounted from one question to the next: the bubble of
  // the question slides, and the answers change in place, with the height of
  // their list moving to the new one.
  return (
    <>
      <SurveyQuestionSlide
        question={
          isHeld && !isGiven
            ? { ...question, explanation: undefined }
            : question
        }
        position={session.session.entries.length}
        isExplanationOpen={isHeld}
      />
      {/* Unfolding is silent: a screen reader is read the explanation here. */}
      {isHeld && (
        <p role="status" className="sr-only">
          {isGiven && question.explanation}
        </p>
      )}
      <AnimatedHeight>
        <SurveyQuestionnaireAnswers
          question={question}
          onPress={(way) => {
            lock();
            reportWay(way);
          }}
          givenAnswerId={givenAnswerId}
          onAnswer={isHeld ? give : answer}
          onSkip={skip}
          onContinue={answer}
        />
      </AnimatedHeight>
    </>
  );
};
