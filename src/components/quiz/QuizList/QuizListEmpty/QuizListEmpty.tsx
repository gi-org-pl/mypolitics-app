import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import {
  EMPTY_CARD_ACTION_CLASS_NAME,
  EMPTY_CARD_CLASS_NAME,
  EMPTY_CARD_TITLE_CLASS_NAME,
} from "@/constants/empty-state";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";

// The list of all quizzes while the site has none: a light card that says so
// and leads to making one.
export const QuizListEmpty = () => (
  <div className={EMPTY_CARD_CLASS_NAME}>
    <h2 className={EMPTY_CARD_TITLE_CLASS_NAME}>
      <Trans>Nie ma tu jeszcze żadnego quizu</Trans>
    </h2>
    <Button
      asChild
      type="outlined"
      variant="primary"
      className={`${EMPTY_CARD_ACTION_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      <Link to={PATHS.editorLanding}>
        <Trans>Zrób własny quiz</Trans>
      </Link>
    </Button>
  </div>
);
