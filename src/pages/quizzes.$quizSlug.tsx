import { useLingui } from "@lingui/react";
import { useEffect } from "react";
import {
  type LoaderFunctionArgs,
  type MetaArgs,
  Navigate,
  type ShouldRevalidateFunctionArgs,
  useLocation,
  useParams,
} from "react-router";

import { HeroAddressRedirect } from "@/components/quiz/HeroAddressRedirect/HeroAddressRedirect";
import { QuizClientHead } from "@/components/quiz/QuizClientHead/QuizClientHead";
import { QuizLanding } from "@/components/quiz/QuizLanding/QuizLanding";
import { QuizLandingLoading } from "@/components/quiz/QuizLanding/QuizLandingLoading/QuizLandingLoading";
import { Error404 } from "@/components/shared/Error404/Error404";
import { SITE_NAME } from "@/constants/document";
import { NOT_FOUND_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { listedQuizPageLoader } from "@/services/api/listedQuizPageLoader";
import type { QuizPageText } from "@/types/quiz-catalogue";
import { SurveyLoadStatus } from "@/types/survey";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import { getQuizPageMeta } from "@/utils/document/getQuizPageMeta";
import { hasQuizPageHead } from "@/utils/document/hasQuizPageHead";
import { useDocumentTitle } from "@/utils/dom/useDocumentTitle";
import { getLegacyRedirect } from "@/utils/redirects/getLegacyRedirect";
import { isHeroAddress } from "@/utils/redirects/isHeroAddress";
import { useQuizLanding } from "@/utils/survey/useQuizLanding";

// What the head of the page says of a quiz of the API's list. It is known only
// when the site is built: a page opened inside the app gets its head without
// it. It belongs to the quiz, not to the rest of the address.
export const loader = ({ params }: LoaderFunctionArgs) =>
  listedQuizPageLoader(params.quizSlug);
export const clientLoader = () => null;
export const shouldRevalidate = ({
  currentParams,
  nextParams,
}: ShouldRevalidateFunctionArgs) =>
  currentParams.quizSlug !== nextParams.quizSlug;

// The quiz's title and description, and its one canonical address.
export const meta = ({
  params,
  matches,
  loaderData,
}: MetaArgs<typeof loader>) =>
  getQuizPageMeta(params.quizSlug, matches, loaderData);

// The landing page of a quiz: /quizzes/:quizSlug. It shows what the quiz is
// and what a taker gets from it. Every quiz of the home page has one (the
// owner's decision of 2026-12-05, #538); its start opens the questionnaire of
// a migrated quiz at /surveys/:quizSlug, and the quiz in the legacy app
// otherwise (`useQuizLanding`). A quiz of the community has one at each of
// its slugs and at its identifier (#837): the page moves, in place, to its
// address - the main slug, or the identifier while it has none - so a link
// with an older slug or the identifier leads to the one address, and it
// gives the head the `meta` cannot know. A slug of no quiz ends on the
// not-found page. The address of a quiz of the legacy app (#885) leads to
// the landing page of the quiz here, and the standing address of the quiz in
// the hero (`HERO_ADDRESS`) to the landing page of that quiz.
//
// With analytics allowed, the page reports the quiz seen, by its slug alone,
// once it is read; the questionnaire reports the quiz finished.
export default function QuizLandingPage({
  loaderData,
}: {
  loaderData?: QuizPageText | null;
}) {
  const { quizSlug = "" } = useParams();
  const { pathname } = useLocation();
  const { i18n } = useLingui();
  const legacyTarget = getLegacyRedirect(pathname);
  const isHero = isHeroAddress(quizSlug);
  const { load, retry, start, address } = useQuizLanding(
    legacyTarget === undefined && !isHero ? quizSlug : "",
  );
  const track = useTrackEvent();
  const isReady = load.status === SurveyLoadStatus.Ready;
  const isElsewhere = address !== undefined && address !== quizSlug;
  const hasBuiltHead = Boolean(loaderData);

  // A quiz of the temporary data that only the list of all quizzes shows has
  // no head in `meta` when the page is opened inside the app: the page gives
  // it its title once it is read.
  useDocumentTitle(
    isReady &&
      address === undefined &&
      !hasBuiltHead &&
      !hasQuizPageHead(quizSlug)
      ? `${load.survey.name ?? quizSlug} | ${SITE_NAME}`
      : undefined,
  );

  useEffect(() => {
    if (isReady && !isElsewhere) track("quiz_view", { quiz: quizSlug });
  }, [isReady, isElsewhere, quizSlug, track]);

  if (legacyTarget !== undefined) {
    return <Navigate replace to={legacyTarget} />;
  }

  if (isHero) {
    return (
      <HeroAddressRedirect
        toPath={PATHS.quiz}
        fallback={<QuizLandingLoading />}
      />
    );
  }

  if (load.status === SurveyLoadStatus.NotFound) {
    return (
      <>
        <QuizClientHead title={i18n._(NOT_FOUND_HEAD.title)} noIndex />
        <Error404 />
      </>
    );
  }

  if (isElsewhere) {
    return <Navigate replace to={PATHS.quiz(address)} />;
  }

  return (
    <>
      {!hasBuiltHead &&
        address !== undefined &&
        load.status === SurveyLoadStatus.Ready && (
          <QuizClientHead
            title={load.survey.name ?? quizSlug}
            path={PATHS.quiz(address)}
          />
        )}
      <QuizLanding load={load} slug={quizSlug} start={start} onRetry={retry} />
    </>
  );
}
