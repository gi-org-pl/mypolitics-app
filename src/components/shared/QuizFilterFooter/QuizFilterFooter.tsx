import { Button } from "@gi-org-pl/athena";
import { plural } from "@lingui/core/macro";
import { Trans, useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FORCED_COLORS_BORDER_CLASS_NAME } from "@/constants/forced-colors";

import type { QuizFilterFooterProps } from "./QuizFilterFooter.types";

// The end of the filters, under a hairline: "Wyczyść" takes every choice
// back, and the main button closes the filters on the list they narrowed,
// saying how many quizzes it holds ("Pokaż 2 quizy").
export const QuizFilterFooter = ({
  resultCount,
  onClear,
  onDone,
}: QuizFilterFooterProps) => {
  const { t } = useLingui();

  return (
    <div className="flex items-center justify-between gap-3 border-t border-gi-light-gray-dark pt-3">
      <button
        type="button"
        onClick={onClear}
        className={`min-h-11 px-1 text-sm leading-5 font-bold text-gi-primary underline ${FOCUS_CLASS_NAME}`}
      >
        <Trans>Wyczyść</Trans>
      </button>
      <Button
        type="primary"
        variant="primary"
        onClick={onDone}
        className={`h-11 px-4 text-sm font-bold ${FORCED_COLORS_BORDER_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        {t({
          message: plural(resultCount, {
            one: "Pokaż # quiz",
            few: "Pokaż # quizy",
            many: "Pokaż # quizów",
            other: "Pokaż # quizu",
          }),
        })}
      </Button>
    </div>
  );
};
