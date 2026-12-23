import { type MetaArgs, Navigate, useParams } from "react-router";

import { PATHS } from "@/constants/paths";
import { HERO_ADDRESS_FORMER_QUIZ } from "@/constants/redirects";
import { getSurveyPageMeta } from "@/utils/document/getSurveyPageMeta";
import { isHeroAddress } from "@/utils/redirects/isHeroAddress";
import { legacyAddressLoader } from "@/utils/redirects/legacyAddressLoader";

// A legacy quiz address (#885) leads to the landing page of the quiz first.
export const clientLoader = legacyAddressLoader;

// A legacy address never reaches the index and never stays on screen, so the
// head is that of the questionnaire it leads to.
export const meta = ({ params, matches }: MetaArgs) =>
  getSurveyPageMeta(params.quizSlug, matches);

// The address of a session in the legacy app: /surveys/:quizSlug/:sessionId.
// Links to it keep working: the address becomes the questionnaire of the quiz
// without a new step of the history, and the identifier is dropped - a
// session is found in the app's own storage. A session under the standing
// address (`HERO_ADDRESS`) is one of the quiz that had it before, whatever
// the hero shows. Whether there is a quiz at the slug, the questionnaire says:
// a quiz of the API is known only once it is read.
export default function LegacySurveyPage() {
  const { quizSlug = "" } = useParams();

  if (isHeroAddress(quizSlug)) {
    return <Navigate replace to={PATHS.survey(HERO_ADDRESS_FORMER_QUIZ)} />;
  }

  return <Navigate replace to={PATHS.survey(quizSlug)} />;
}
