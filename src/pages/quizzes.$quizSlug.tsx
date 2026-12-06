import { useEffect } from "react";
import { type MetaArgs, useNavigate, useParams } from "react-router";

import { Error404 } from "@/components/shared/Error404/Error404";
import { SurveyDebug } from "@/components/survey/SurveyDebug/SurveyDebug";
import { SurveyQuestionnaire } from "@/components/survey/SurveyQuestionnaire/SurveyQuestionnaire";
import { PATHS } from "@/constants/paths";
import { SurveyLoadStatus } from "@/types/survey";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import { getQuizPageMeta } from "@/utils/document/getQuizPageMeta";
import { getProjectId } from "@/utils/survey/getProjectId";
import { isQuizMigrated } from "@/utils/survey/isQuizMigrated";
import { useSurvey } from "@/utils/survey/useSurvey";

// The name and description of the quiz, and its canonical address.
export const meta = ({ params, matches }: MetaArgs) =>
  getQuizPageMeta(params.quizSlug, matches);

// The address a quiz is taken at: /quizzes/:quizSlug. The slug says which
// quiz, and nothing else is ever in the address - not the phase, not the
// question, not the session. A slug the app does not know, a quiz the API
// does not have and a quiz that is not migrated - read, but with no result
// modules (`isQuizMigrated`) - all end on the not-found page of the site. A
// taker whose result is calculated is taken to the address of that result,
// inside the app. The one parameter the page reads is `?debug`, which
// turns on the debug mode (`useDebugMode`): the quiz then has its debug panel
// after the questionnaire, or beside the column on a wide screen.
//
// The spacing around the screen is the page's, and so is its width: one
// centred column at every width, never wider than a comfortable line of text.
// The column is `relative`: the debug panel is placed against it.
//
// With analytics allowed, the page reports the quiz seen, once it is read,
// and the quiz finished, by its slug alone.
export default function QuizPage() {
  const { quizSlug } = useParams();
  const navigate = useNavigate();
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

  return (
    <div className="relative mx-auto box-content max-w-120 px-4 pt-4 pb-8 md:pt-8 md:pb-24">
      <SurveyQuestionnaire
        load={load}
        onRetry={retry}
        onResultOpen={(resultId) => {
          track("survey_finish", { quiz: quizSlug });
          navigate(PATHS.result(resultId));
        }}
      />
      {load.status === SurveyLoadStatus.Ready && (
        <SurveyDebug survey={load.survey} />
      )}
    </div>
  );
}
