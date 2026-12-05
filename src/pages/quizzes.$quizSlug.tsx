import { useNavigate, useParams, useSearchParams } from "react-router";

import { Error404 } from "@/components/shared/Error404/Error404";
import { SurveyQuestionnaire } from "@/components/survey/SurveyQuestionnaire/SurveyQuestionnaire";
import { COMPARISON_LINK_PARAM, PATHS } from "@/constants/paths";
import { SurveyLoadStatus } from "@/types/survey";
import { decodeComparisonLink } from "@/utils/comparison/link/decodeComparisonLink";
import { toJoinedLink } from "@/utils/comparison/link/toJoinedLink";
import { getProjectId } from "@/utils/survey/getProjectId";
import { isQuizMigrated } from "@/utils/survey/isQuizMigrated";
import { useSurvey } from "@/utils/survey/useSurvey";

// The address a quiz is taken at: /quizzes/:quizSlug. The slug says which
// quiz, and nothing else is ever in the address - not the phase, not the
// question, not the session. A slug the app does not know, a quiz the API
// does not have and a quiz that is not migrated - read, but with no result
// modules (`isQuizMigrated`) - all end on the not-found page of the site. A
// taker whose result is calculated is taken to the address of that result,
// inside the app.
//
// A quiz opened to join a comparison carries its link in the address: the
// taker is then taken to their result compared with the people of that link.
// The address is built from the result identifiers alone, so nothing else
// the address carries can send the taker anywhere.
//
// The spacing around the screen is the page's, and so is its width: one
// centred column at every width, never wider than a comfortable line of text.
export default function QuizPage() {
  const { quizSlug } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const joinedIds = decodeComparisonLink(
    searchParams.get(COMPARISON_LINK_PARAM),
  );
  const { load, retry } = useSurvey(getProjectId(quizSlug));

  if (
    load.status === SurveyLoadStatus.NotFound ||
    isQuizMigrated(load) === false
  ) {
    return <Error404 />;
  }

  return (
    <div className="mx-auto box-content max-w-120 px-4 pt-4 pb-8 md:pt-8 md:pb-24">
      <SurveyQuestionnaire
        load={load}
        onRetry={retry}
        onResultOpen={(resultId) =>
          navigate(
            PATHS.result(
              resultId,
              joinedIds && toJoinedLink(resultId, joinedIds),
            ),
          )
        }
      />
    </div>
  );
}
