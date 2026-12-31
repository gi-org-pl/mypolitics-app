import { useState } from "react";
import {
  type MetaArgs,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router";

import { HeroAddressRedirect } from "@/components/quiz/HeroAddressRedirect/HeroAddressRedirect";
import { Error404 } from "@/components/shared/Error404/Error404";
import { SurveyDebug } from "@/components/survey/SurveyDebug/SurveyDebug";
import { SurveyInfo } from "@/components/survey/SurveyInfo/SurveyInfo";
import { SurveyPageFrame } from "@/components/survey/SurveyPageFrame/SurveyPageFrame";
import { SurveyQuestionnaire } from "@/components/survey/SurveyQuestionnaire/SurveyQuestionnaire";
import { SITE_NAME } from "@/constants/document";
import { PATHS } from "@/constants/paths";
import { SurveyLoadStatus } from "@/types/survey";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import { decodeComparisonLink } from "@/utils/comparison/link/decodeComparisonLink";
import { toJoinedLink } from "@/utils/comparison/link/toJoinedLink";
import { getSurveyPageMeta } from "@/utils/document/getSurveyPageMeta";
import { useDocumentTitle } from "@/utils/dom/useDocumentTitle";
import { useIsPageTransitionAllowed } from "@/utils/page-transition/useIsPageTransitionAllowed";
import { getQuizAddress } from "@/utils/quiz-slugs/getQuizAddress";
import { isHeroAddress } from "@/utils/redirects/isHeroAddress";
import { legacyAddressLoader } from "@/utils/redirects/legacyAddressLoader";
import { isQuizMigrated } from "@/utils/survey/isQuizMigrated";
import { useNewAttempt } from "@/utils/survey/session/useNewAttempt";
import { useQuizSurvey } from "@/utils/survey/useQuizSurvey";

const COLUMN_CLASS =
  "relative mx-auto box-content max-w-120 px-4 pt-4 pb-8 md:pt-8 md:pb-24";

// A legacy quiz address (#885) leads to the landing page of the quiz first.
export const clientLoader = legacyAddressLoader;

// A step of the landing page, not a page of its own in search.
export const meta = ({ matches }: MetaArgs) => getSurveyPageMeta(matches);

// The address a quiz is taken at: /surveys/:quizSlug, opened from the landing
// page of the quiz (/quizzes/:quizSlug). The slug says which quiz, and nothing
// else is ever in the address - not the phase, not the question, not the
// session. A quiz is taken at any of its slugs and at its identifier
// (`useQuizSurvey`, #837). A quiz the API does not have and a quiz that is
// not migrated both end on the not-found page of the site. A taker whose
// result is calculated is taken to the address of that result, inside the app,
// revealed with a view transition. The page reads two parameters. `?debug`
// turns on the debug mode (`useDebugMode`): the quiz
// then has its debug panel after the questionnaire, or beside the column on a
// wide screen. A comparison link
// (`decodeComparisonLink`) is a comparison the taker joins: they are then
// taken to their result compared with the people of that link. That address
// is built from the result identifiers and the names alone, each one
// encoded, so nothing else the address carries can send the taker anywhere.
//
// The standing address of the quiz in the hero (`HERO_ADDRESS`) leads to the
// questionnaire of that quiz.
//
// A quiz replaced by a newer version while it was taken starts anew in that
// version, at its identifier: a slug may lead to the old version for some
// minutes more.
//
// Opened from a link after a finished attempt, the quiz starts anew
// (`useNewAttempt`).
//
// The heading of the page is the name of the quiz, for screen readers alone:
// the questionnaire shows the name in its controls, and only in some phases.
//
// The marking of the programmes that paid for the quiz stands directly above
// the footer, as on its landing page: that of the quiz answered now, which the
// questionnaire names for its phase (`onFundingChange`).
//
// The spacing around the screen is the page's, and so is its width: one
// centred column at every width, never wider than a comfortable line of text.
// The column is `relative`: the debug panel is placed against it.
//
// With analytics allowed, the page reports the quiz finished, by its address
// alone (`getQuizAddress`), whichever of its slugs or identifiers it was
// opened at; the landing page reports the quiz seen. PostHog is also told that
// the quiz was started and how far the taker got, never which question or what
// they answered.
export default function SurveyPage() {
  const { quizSlug } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const joinedPeople = decodeComparisonLink(searchParams);
  const { load, retry } = useQuizSurvey(quizSlug);
  const track = useTrackEvent();
  const quiz =
    (load.status === SurveyLoadStatus.Ready
      ? getQuizAddress(load.survey)
      : undefined) ?? quizSlug;
  const isTransitionAllowed = useIsPageTransitionAllowed();
  const [fundingTags, setFundingTags] = useState<string[]>();

  useNewAttempt(
    load.status === SurveyLoadStatus.Ready ? load.survey : undefined,
  );

  // The questionnaire is named after its quiz; without a title of its own it
  // would keep the shell's, which is the title of a result.
  useDocumentTitle(
    load.status === SurveyLoadStatus.Ready
      ? `${load.survey.name ?? quizSlug} | ${SITE_NAME}`
      : undefined,
  );

  if (isHeroAddress(quizSlug)) {
    return (
      <HeroAddressRedirect
        toPath={PATHS.survey}
        fallback={
          <div className={COLUMN_CLASS}>
            <SurveyQuestionnaire
              load={{ status: SurveyLoadStatus.Loading }}
              onRetry={retry}
              onResultOpen={() => {}}
            />
          </div>
        }
      />
    );
  }

  if (
    load.status === SurveyLoadStatus.NotFound ||
    isQuizMigrated(load) === false
  ) {
    return <Error404 />;
  }

  return (
    <SurveyPageFrame
      columnClassName={COLUMN_CLASS}
      fundingTags={
        load.status === SurveyLoadStatus.Ready ? fundingTags : undefined
      }
    >
      {load.status === SurveyLoadStatus.Ready && (
        <h1 className="sr-only">{load.survey.name ?? quizSlug}</h1>
      )}
      <SurveyQuestionnaire
        load={load}
        onRetry={retry}
        onStart={() => sendPosthogEvent("quiz_started", { quiz })}
        onProgress={(percent) =>
          sendPosthogEvent("quiz_progress", { quiz, percent })
        }
        onAbandon={(lastPercent) =>
          sendPosthogEvent("quiz_abandoned", {
            quiz,
            last_percent: lastPercent,
          })
        }
        onFinish={() => track("survey_finish", { quiz })}
        onResultOpen={(resultId) => {
          navigate(
            PATHS.result(
              resultId,
              joinedPeople && toJoinedLink(resultId, joinedPeople),
            ),
            { viewTransition: isTransitionAllowed },
          );
        }}
        onFundingChange={setFundingTags}
        onNewerVersionOpen={(surveyId) =>
          navigate(PATHS.survey(surveyId, searchParams), { replace: true })
        }
      />
      {/* The line stands in the space the column keeps at its end, so a page
          that fitted a desktop screen still does. */}
      {load.status === SurveyLoadStatus.Ready && (
        <div className="mt-2 empty:hidden md:last:-mb-13">
          <SurveyInfo survey={load.survey} />
        </div>
      )}
      {load.status === SurveyLoadStatus.Ready && (
        <SurveyDebug survey={load.survey} />
      )}
    </SurveyPageFrame>
  );
}
