import { type MetaArgs, Navigate, useParams } from "react-router";

import { Error404 } from "@/components/shared/Error404/Error404";
import { NOT_FOUND_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { HERO_ADDRESS_FORMER_QUIZ } from "@/constants/redirects";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { isHeroAddress } from "@/utils/redirects/isHeroAddress";
import { legacyAddressLoader } from "@/utils/redirects/legacyAddressLoader";
import { getProjectId } from "@/utils/survey/getProjectId";

// A legacy quiz address (#885) leads to the landing page of the quiz first.
export const clientLoader = legacyAddressLoader;

// A legacy address never reaches the index. The only one that stays on screen
// is one that leads nowhere, so the head is that of the not-found page.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta({ head: NOT_FOUND_HEAD, noIndex: true }, matches);

// The address of a session in the legacy app: /surveys/:quizSlug/:sessionId.
// Links to it keep working: the address becomes the questionnaire of the quiz
// without a new step of the history, and the identifier is dropped - a
// session is found in the app's own storage. A session under the standing
// address (`HERO_ADDRESS`) is one of the quiz that had it before, whatever
// the hero shows. A slug the app does not know ends on the not-found page
// here already.
export default function LegacySurveyPage() {
  const { quizSlug } = useParams();

  if (isHeroAddress(quizSlug)) {
    return <Navigate replace to={PATHS.survey(HERO_ADDRESS_FORMER_QUIZ)} />;
  }

  if (quizSlug === undefined || getProjectId(quizSlug) === undefined) {
    return <Error404 />;
  }

  return <Navigate replace to={PATHS.survey(quizSlug)} />;
}
