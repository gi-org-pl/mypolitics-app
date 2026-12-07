import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import { PATHS } from "@/constants/paths";
import { QUIZ_START_WATCHED_ATTRIBUTE } from "@/constants/quiz-landing";
import { useIsPageTransitionAllowed } from "@/utils/page-transition/useIsPageTransitionAllowed";

import { START_LINK_CLASS_NAMES } from "./QuizStartLink.constants";
import type { QuizStartLinkProps } from "./QuizStartLink.types";

// The primary action of the landing page of a quiz: a pill that opens the
// questionnaire of a migrated quiz in this app, or the quiz in the legacy
// app. It is a real link, so the address is in the HTML, and the
// questionnaire comes with a view transition. Every one but the
// sticky bar's own is marked, so the bar gives way while one is on screen.
export const QuizStartLink = ({
  start,
  appearance = "primary",
  isWatched = true,
}: QuizStartLinkProps) => {
  const watched = isWatched ? { [QUIZ_START_WATCHED_ATTRIBUTE]: "" } : {};
  const label = <Trans>Rozwiąż quiz</Trans>;
  const isTransitionAllowed = useIsPageTransitionAllowed();

  return (
    <Button
      asChild
      type={appearance === "light" ? "outlined" : "primary"}
      variant="primary"
      className={START_LINK_CLASS_NAMES[appearance]}
    >
      {start.type === "survey" ? (
        <Link
          to={PATHS.survey(start.slug)}
          viewTransition={isTransitionAllowed}
          {...watched}
        >
          {label}
        </Link>
      ) : (
        <a href={start.url} {...watched}>
          {label}
        </a>
      )}
    </Button>
  );
};
