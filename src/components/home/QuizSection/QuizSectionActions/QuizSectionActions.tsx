import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import { ACTION_CLASS_NAME } from "./QuizSectionActions.constants";
import type { QuizSectionActionsProps } from "./QuizSectionActions.types";

// The action under the list. Creating a quiz has its own section of the home
// page, so it is not repeated here.
export const QuizSectionActions = ({ onShowMore }: QuizSectionActionsProps) => (
  <div className="flex flex-wrap gap-2">
    <Button
      type="outlined"
      variant="primary"
      className={`${ACTION_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      onClick={onShowMore}
    >
      <Trans>Zobacz więcej</Trans>
    </Button>
  </div>
);
