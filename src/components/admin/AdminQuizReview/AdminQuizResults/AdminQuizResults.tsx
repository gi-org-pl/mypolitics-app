import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import diceIcon from "@/assets/icons/dice.svg";
import { ResultsColumns } from "@/components/results/ResultsColumns/ResultsColumns";
import { ResultsHeader } from "@/components/results/ResultsHeader/ResultsHeader";
import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import { COMPACT_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";
import {
  RESULTS_PANEL_PADDING_CLASS_NAME,
  RESULTS_SHEET_CLASS_NAME,
} from "@/constants/results";
import { ResultSourceContext } from "@/utils/module-scene/resultSourceContext";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminQuizResultsProps } from "./AdminQuizResults.types";
import { useRandomResult } from "./utils/useRandomResult";

// The whole result of the quiz as a taker would see it, for random answers;
// the button draws another one.
export const AdminQuizResults = ({ survey }: AdminQuizResultsProps) => {
  const { source, resolved, drawAnother } = useRandomResult(survey);
  const { header, modules } = resolved;

  if (header === undefined && modules.length === 0)
    return (
      <p className={`${NOTICE_CARD_CLASS_NAME} font-bold`}>
        <Trans>Wygląd wyników nie jest jeszcze ustawiony</Trans>
      </p>
    );

  return (
    <div className="-mx-4 flex flex-col items-center gap-4 bg-gi-ash p-4 md:mx-0 md:rounded-[20px] md:p-6">
      <Button
        type="outlined"
        variant="primary"
        onClick={drawAnother}
        LeftIcon={
          <span
            aria-hidden
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-5 mask-contain`}
            style={getIconMaskStyle(diceIcon)}
          />
        }
        className={`${COMPACT_BUTTON_CLASS_NAME} gap-2 bg-white max-md:w-full`}
      >
        <Trans>Losuj wynik</Trans>
      </Button>
      <div className={`${RESULTS_SHEET_CLASS_NAME} max-w-178`}>
        <div aria-live="polite">
          {header && <ResultsHeader {...header} headingLevel={3} />}
        </div>
        <AnimatedHeight>
          <div className={RESULTS_PANEL_PADDING_CLASS_NAME}>
            <ResultSourceContext value={source}>
              <ResultsColumns modules={modules} />
            </ResultSourceContext>
          </div>
        </AnimatedHeight>
      </div>
    </div>
  );
};
