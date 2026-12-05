import { Trans } from "@lingui/react/macro";

import checkmarkIcon from "@/assets/icons/checkmark.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { EditorSaveStatusProps } from "./EditorSaveStatus.types";

const ACTION_CLASS_NAME = `rounded-sm font-bold text-gi-primary underline underline-offset-2 ${FOCUS_CLASS_NAME}`;

// The line under the title: where the draft stands and whether it is saved -
// "Szkic · zapisano", "Gotowe do wysłania · zapisano", "Zapisywanie…",
// "Czeka na sprawdzenie", or "Nie zapisano" with a retry and an export of the
// version in memory. A conflict is explained by its own modal; the line only
// offers the export.
export const EditorSaveStatus = ({
  saveStatus,
  quizStatus,
  isReady,
  onRetry,
  onExport,
}: EditorSaveStatusProps) => {
  const isFailed = saveStatus === "failed" || saveStatus === "conflict";

  return (
    <p
      role="status"
      className="flex min-w-0 flex-wrap items-center gap-x-1.5 text-sm leading-4.5 text-gi-primary/60"
    >
      {quizStatus === "in_review" && (
        <span className="flex items-center gap-1.5 font-bold text-gi-orange-hover">
          <span aria-hidden className="size-1.5 rounded-full bg-current" />
          <Trans>Czeka na sprawdzenie</Trans>
        </span>
      )}
      {quizStatus !== "in_review" && isFailed && (
        <>
          <span className="font-bold text-gi-red">
            <Trans>Nie zapisano</Trans>
          </span>
          {saveStatus === "failed" && (
            <button
              type="button"
              onClick={onRetry}
              className={ACTION_CLASS_NAME}
            >
              <Trans>Ponów</Trans>
            </button>
          )}
          <button
            type="button"
            onClick={onExport}
            className={ACTION_CLASS_NAME}
          >
            <Trans>Eksportuj</Trans>
          </button>
        </>
      )}
      {quizStatus !== "in_review" &&
        (saveStatus === "saving" || saveStatus === "unsaved") && (
          <Trans>Zapisywanie…</Trans>
        )}
      {quizStatus !== "in_review" && saveStatus === "saved" && (
        <span className="flex items-center gap-1.5">
          {isReady && (
            <span
              aria-hidden
              className={`${ICON_MASK_CLASS_NAME} size-2.5 mask-contain text-gi-green`}
              style={getIconMaskStyle(checkmarkIcon)}
            />
          )}
          {isReady ? (
            <Trans>Gotowe do wysłania · zapisano</Trans>
          ) : (
            <Trans>Szkic · zapisano</Trans>
          )}
        </span>
      )}
    </p>
  );
};
