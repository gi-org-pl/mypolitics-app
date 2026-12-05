import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import { PATHS } from "@/constants/paths";
import { QUIZ_START_WATCHED_ATTRIBUTE } from "@/constants/quiz-landing";

import { START_LINK_CLASS_NAMES } from "./QuizStartLink.constants";
import type { QuizStartLinkProps } from "./QuizStartLink.types";

// The primary action of the landing page of a quiz: a pill that opens the
// questionnaire. It is a real link, so the address is in the HTML. Every one
// but the sticky bar's own is marked, so the bar gives way while one is on
// screen.
export const QuizStartLink = ({
  slug,
  appearance = "primary",
  isWatched = true,
}: QuizStartLinkProps) => (
  <Button
    asChild
    type={appearance === "light" ? "outlined" : "primary"}
    variant="primary"
    className={START_LINK_CLASS_NAMES[appearance]}
  >
    <Link
      to={PATHS.survey(slug)}
      {...(isWatched && { [QUIZ_START_WATCHED_ATTRIBUTE]: "" })}
    >
      <Trans>Rozwiąż quiz</Trans>
    </Link>
  </Button>
);
