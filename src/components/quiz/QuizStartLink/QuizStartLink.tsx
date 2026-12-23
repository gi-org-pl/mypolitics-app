import { Trans } from "@lingui/react/macro";

import { StartButton } from "@/components/shared/StartButton/StartButton";
import { PATHS } from "@/constants/paths";
import { STICKY_START_YIELD_ATTRIBUTE } from "@/constants/quiz-landing";
import { useIsPageTransitionAllowed } from "@/utils/page-transition/useIsPageTransitionAllowed";
import { useHasStartedSurvey } from "@/utils/survey/session/useHasStartedSurvey";

import {
  START_LINK_CLASS_NAMES,
  START_LINK_TONES,
} from "./QuizStartLink.constants";
import type { QuizStartLinkProps } from "./QuizStartLink.types";

// The primary action of the landing page of a quiz: the pill of the start
// button, which opens the questionnaire of a migrated quiz in this app, or
// the quiz in the legacy app. It is a real link, so the address is in the
// HTML, and the questionnaire comes with a view transition. Every one but
// the sticky bar's own is marked, so the bar gives way while one is on
// screen. For a quiz the taker has begun, it says to continue and shows the
// continue icon; the questionnaire restores the stored session. In the slim
// band over a result it is the short start, one word, compact on a phone.
export const QuizStartLink = ({
  start,
  appearance = "primary",
  isWatched = true,
}: QuizStartLinkProps) => {
  const isTransitionAllowed = useIsPageTransitionAllowed();
  const isSurvey = start.type === "survey";
  const isContinue = useHasStartedSurvey(
    isSurvey ? start.slug : undefined,
    isSurvey ? start.projectId : undefined,
  );
  const isShort = appearance === "band";
  const continueLabel = isShort ? (
    <Trans>Kontynuuj</Trans>
  ) : (
    <Trans>Kontynuuj quiz</Trans>
  );
  const startLabel = isShort ? (
    <Trans>Rozpocznij</Trans>
  ) : (
    <Trans>Rozwiąż quiz</Trans>
  );
  const label = isContinue ? continueLabel : startLabel;

  return (
    <StartButton
      shape="pill"
      tone={START_LINK_TONES[appearance]}
      label={label}
      isContinue={isContinue}
      isCompactOnPhone={isShort}
      to={isSurvey ? PATHS.survey(start.slug) : start.url}
      isExternal={!isSurvey}
      viewTransition={isSurvey ? isTransitionAllowed : undefined}
      className={START_LINK_CLASS_NAMES[appearance]}
      dataAttributes={
        isWatched ? { [STICKY_START_YIELD_ATTRIBUTE]: "" } : undefined
      }
    />
  );
};
