import { useParams } from "react-router";

import { QuizLanding } from "@/components/quiz/QuizLanding/QuizLanding";
import { Error404 } from "@/components/shared/Error404/Error404";
import { SurveyLoadStatus } from "@/types/survey";
import { getProjectId } from "@/utils/survey/getProjectId";
import { isQuizMigrated } from "@/utils/survey/isQuizMigrated";
import { useSurvey } from "@/utils/survey/useSurvey";

// The landing page of a quiz: /quizzes/:quizSlug. It shows what the quiz is
// and what a taker gets from it; its action opens the questionnaire at
// /surveys/:quizSlug. A slug the app does not know, a quiz the API does not
// have and a quiz that is not migrated all end on the not-found page: such a
// quiz has no landing page in this app.
export default function QuizLandingPage() {
  const { quizSlug = "" } = useParams();
  const { load, retry } = useSurvey(getProjectId(quizSlug));

  if (
    load.status === SurveyLoadStatus.NotFound ||
    (load.status === SurveyLoadStatus.Ready && !isQuizMigrated(load))
  ) {
    return <Error404 />;
  }

  return <QuizLanding load={load} slug={quizSlug} onRetry={retry} />;
}
