import { useLingui } from "@lingui/react";
import { useEffect } from "react";
import { type MetaArgs, Navigate, useParams } from "react-router";

import { QuizClientHead } from "@/components/quiz/QuizClientHead/QuizClientHead";
import { QuizLanding } from "@/components/quiz/QuizLanding/QuizLanding";
import { Error404 } from "@/components/shared/Error404/Error404";
import { NOT_FOUND_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { SurveyLoadStatus } from "@/types/survey";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import { getQuizPageMeta } from "@/utils/document/getQuizPageMeta";
import { legacyQuizLoader } from "@/utils/redirects/legacyQuizLoader";
import { useQuizLanding } from "@/utils/survey/useQuizLanding";

// A legacy quiz address (#885) leads to the landing page of the quiz first.
export const clientLoader = legacyQuizLoader;

// The quiz's title and description, and its one canonical address.
export const meta = ({ params, matches }: MetaArgs) =>
  getQuizPageMeta(params.quizSlug, matches);

// The landing page of a quiz: /quizzes/:quizSlug. It shows what the quiz is
// and what a taker gets from it. Every quiz of the home page has one (the
// owner's decision of 2026-12-05, #538); its start opens the questionnaire of
// a migrated quiz at /surveys/:quizSlug, and the quiz in the legacy app
// otherwise (`useQuizLanding`). A quiz of the community has one at each of
// its slugs and at its identifier (#837): the page moves, in place, to its
// address - the main slug, or the identifier while it has none - so a link
// with an older slug or the identifier leads to the one address, and it
// gives the head the `meta` cannot know. A slug of no quiz ends on the
// not-found page.
//
// With analytics allowed, the page reports the quiz seen, by its slug alone,
// once it is read; the questionnaire reports the quiz finished.
export default function QuizLandingPage() {
  const { quizSlug = "" } = useParams();
  const { i18n } = useLingui();
  const { load, retry, start, address } = useQuizLanding(quizSlug);
  const track = useTrackEvent();
  const isReady = load.status === SurveyLoadStatus.Ready;
  const isElsewhere = address !== undefined && address !== quizSlug;

  useEffect(() => {
    if (isReady && !isElsewhere) track("quiz_view", { quiz: quizSlug });
  }, [isReady, isElsewhere, quizSlug, track]);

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
      {address !== undefined && load.status === SurveyLoadStatus.Ready && (
        <QuizClientHead
          title={load.survey.name ?? quizSlug}
          path={PATHS.quiz(address)}
        />
      )}
      <QuizLanding load={load} slug={quizSlug} start={start} onRetry={retry} />
    </>
  );
}
