import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TURN_CLASS_NAME } from "@/constants/motion";

import type { QuizExamplePosterFoldProps } from "./QuizExamplePosterFold.types";

// The control at the foot of the poster that opens the rest of the example
// in place and folds it again: the fold control of the result's lists, with
// its words written out. Its chevron turns when it opens.
export const QuizExamplePosterFold = ({
  isExpanded,
  onToggle,
}: QuizExamplePosterFoldProps) => (
  <Button
    type="ghost"
    variant="primary"
    size="small"
    aria-expanded={isExpanded}
    onClick={onToggle}
    className={`h-12 w-full gap-2 rounded-t-none rounded-b-4xl border-t border-gi-ash text-base leading-none font-bold ${FOCUS_CLASS_NAME}`}
  >
    {isExpanded ? <Trans>Pokaż mniej</Trans> : <Trans>Pokaż cały wynik</Trans>}
    <img
      src={chevronDownIcon}
      alt=""
      className={`${TURN_CLASS_NAME} ${isExpanded ? "rotate-180" : ""}`}
    />
  </Button>
);
