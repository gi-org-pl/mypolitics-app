import { useEffect } from "react";
import { type MetaArgs, useParams } from "react-router";

import { QuizLanding } from "@/components/quiz/QuizLanding/QuizLanding";
import { Error404 } from "@/components/shared/Error404/Error404";
import { SurveyLoadStatus } from "@/types/survey";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import { getQuizPageMeta } from "@/utils/document/getQuizPageMeta";
import { getProjectId } from "@/utils/survey/getProjectId";
import { isQuizMigrated } from "@/utils/survey/isQuizMigrated";
import { useSurvey } from "@/utils/survey/useSurvey";

// The name and description of the quiz, and its canonical address.
export const meta = ({ params, matches }: MetaArgs) =>
  getQuizPageMeta(params.quizSlug, matches);

// The landing page of a quiz: /quizzes/:quizSlug. It shows what the quiz is
// and what a taker gets from it; its action opens the questionnaire at
// /surveys/:quizSlug. A slug the app does not know, a quiz the API does not
// have and a quiz that is not migrated all end on the not-found page: such a
// quiz has no landing page in this app.
//
// With analytics allowed, the page reports the quiz seen, by its slug alone,
// once it is read; the questionnaire reports the quiz finished.
export default function QuizLandingPage() {
  const { quizSlug = "" } = useParams();
  const { load, retry } = useSurvey(getProjectId(quizSlug));
  const track = useTrackEvent();
  const isReady = load.status === SurveyLoadStatus.Ready;

  useEffect(() => {
    if (isReady) track("quiz_view", { quiz: quizSlug });
  }, [isReady, quizSlug, track]);

  if (
    load.status === SurveyLoadStatus.NotFound ||
    isQuizMigrated(load) === false
  ) {
    return <Error404 />;
  }

  return <QuizLanding load={load} slug={quizSlug} onRetry={retry} />;
}
