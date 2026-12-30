import { Trans } from "@lingui/react/macro";

import type { MyQuizzesSendStatusProps } from "./MyQuizzesSendStatus.types";

// The one place that tells a screen reader how the choice and the batch
// stand; the header and the bar show the same without announcing it. It is on
// the page from the start, so each change of it is read.
export const MyQuizzesSendStatus = ({
  isOpen,
  chosenCount,
  total,
  progress,
  sent,
}: MyQuizzesSendStatusProps) => {
  const isBatchOver = !progress && sent !== undefined;

  return (
    <p role="status" className="sr-only">
      {progress && (
        <Trans>
          Wysyłanie: {progress.position} z {progress.total}
        </Trans>
      )}
      {isBatchOver && (
        <Trans>
          Wysłano: {sent.count} z {sent.total}
        </Trans>
      )}
      {!progress && !isBatchOver && isOpen && total > 0 && (
        <Trans>
          Zaznaczone: {chosenCount} z {total}
        </Trans>
      )}
    </p>
  );
};
