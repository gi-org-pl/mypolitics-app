import { Trans } from "@lingui/react/macro";

import { StartButton } from "@/components/shared/StartButton/StartButton";
import { PATHS } from "@/constants/paths";
import { QUIZ_START_WATCHED_ATTRIBUTE } from "@/constants/quiz-landing";
import { useIsPageTransitionAllowed } from "@/utils/page-transition/useIsPageTransitionAllowed";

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
// screen.
export const QuizStartLink = ({
  start,
  appearance = "primary",
  isWatched = true,
}: QuizStartLinkProps) => {
  const isTransitionAllowed = useIsPageTransitionAllowed();
  const isSurvey = start.type === "survey";

  return (
    <StartButton
      shape="pill"
      tone={START_LINK_TONES[appearance]}
      label={<Trans>Rozwiąż quiz</Trans>}
      to={isSurvey ? PATHS.survey(start.slug) : start.url}
      isExternal={!isSurvey}
      viewTransition={isSurvey ? isTransitionAllowed : undefined}
      className={START_LINK_CLASS_NAMES[appearance]}
      dataAttributes={
        isWatched ? { [QUIZ_START_WATCHED_ATTRIBUTE]: "" } : undefined
      }
    />
  );
};
