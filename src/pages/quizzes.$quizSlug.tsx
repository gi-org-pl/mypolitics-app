import { useEffect } from "react";
import { type MetaArgs, useParams } from "react-router";

import { QuizLanding } from "@/components/quiz/QuizLanding/QuizLanding";
import { Error404 } from "@/components/shared/Error404/Error404";
import { SurveyLoadStatus } from "@/types/survey";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import { getQuizPageMeta } from "@/utils/document/getQuizPageMeta";
import { useQuizLanding } from "@/utils/survey/useQuizLanding";

// The quiz's title and description, and its one canonical address.
export const meta = ({ params, matches }: MetaArgs) =>
  getQuizPageMeta(params.quizSlug, matches);

// The landing page of a quiz: /quizzes/:quizSlug. It shows what the quiz is
// and what a taker gets from it. Every quiz of the home page has one (the
// owner's decision of 2026-12-05, #538); its start opens the questionnaire of
// a migrated quiz at /surveys/:quizSlug, and the quiz in the legacy app
// otherwise (`useQuizLanding`). A slug of no quiz ends on the not-found page.
//
// With analytics allowed, the page reports the quiz seen, by its slug alone,
// once it is read; the questionnaire reports the quiz finished.
export default function QuizLandingPage() {
  const { quizSlug = "" } = useParams();
  const { load, retry, start } = useQuizLanding(quizSlug);
  const track = useTrackEvent();
  const isReady = load.status === SurveyLoadStatus.Ready;

  useEffect(() => {
    if (isReady) track("quiz_view", { quiz: quizSlug });
  }, [isReady, quizSlug, track]);

  if (load.status === SurveyLoadStatus.NotFound) {
    return <Error404 />;
  }

  return (
    <QuizLanding load={load} slug={quizSlug} start={start} onRetry={retry} />
  );
}
