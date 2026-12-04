import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";

import { RESULTS_NOTICES } from "./ResultsScreenNotice.constants";
import type { ResultsScreenNoticeProps } from "./ResultsScreenNotice.types";

// A state of the screen that has no result to show: what it is, what to do
// about it where there is something to do, and the retry where loading again
// can help.
export const ResultsScreenNotice = ({
  status,
  onRetry,
}: ResultsScreenNoticeProps) => {
  const { t } = useLingui();
  const { title, line, canRetry } = RESULTS_NOTICES[status];

  return (
    <div role="alert" className={NOTICE_CARD_CLASS_NAME}>
      <div className="flex w-full flex-col gap-2">
        <h1 className="text-lg leading-[21px] font-bold">{t(title)}</h1>
        {line && <p>{t(line)}</p>}
      </div>
      {canRetry && (
        <Button
          type="primary"
          variant="primary"
          onClick={onRetry}
          className={TALL_BUTTON_CLASS_NAME}
        >
          <Trans>Spróbuj ponownie</Trans>
        </Button>
      )}
    </div>
  );
};
