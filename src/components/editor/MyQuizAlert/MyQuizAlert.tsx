import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import closeIcon from "@/assets/icons/close.svg";
import resetIcon from "@/assets/icons/reset.svg";
import warningIcon from "@/assets/icons/warning.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import {
  BUTTON_ICON_MASK_CLASS_NAME,
  ICON_MASK_CLASS_NAME,
} from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { MyQuizAlertProps } from "./MyQuizAlert.types";

// What did not work on the author's list, in one line with the red warning
// mark: the retry button when trying again can help, and the cross that puts
// it away. Under a quiz it sits on the panel the card stands on; on the page
// it is a panel of its own. Where the line is short, the buttons go under
// the words.
export const MyQuizAlert = ({
  message,
  isFramed = false,
  onRetry,
  onDismiss,
}: MyQuizAlertProps) => {
  const { t } = useLingui();

  return (
    <div
      className={`flex w-full flex-wrap items-center gap-x-3 gap-y-2 text-gi-primary ${isFramed ? "rounded-[20px] bg-gi-red/8 py-3 pr-3 pl-4 ring-1 ring-gi-red/20 ring-inset" : ""}`}
    >
      <p
        role="alert"
        className="flex min-w-0 flex-1 basis-56 items-start gap-2 text-sm leading-5 font-medium"
      >
        <span
          aria-hidden="true"
          className={`${ICON_MASK_CLASS_NAME} mt-0.5 size-4 shrink-0 mask-contain text-gi-red forced-colors:bg-[color:CanvasText]`}
          style={getIconMaskStyle(warningIcon)}
        />
        <span className="min-w-0 wrap-break-word">{message}</span>
      </p>
      <div className="ml-auto flex shrink-0 items-center gap-1">
        {onRetry && (
          <Button
            type="outlined"
            variant="primary"
            onClick={onRetry}
            LeftIcon={
              <span
                aria-hidden="true"
                className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
                style={getIconMaskStyle(resetIcon)}
              />
            }
            className={`h-10 gap-2 border-gi-primary/20 bg-white px-4 text-sm leading-5 font-bold text-gi-primary ${FOCUS_CLASS_NAME}`}
          >
            <Trans>Ponów</Trans>
          </Button>
        )}
        <button
          type="button"
          aria-label={t`Zamknij`}
          onClick={onDismiss}
          className={`flex size-10 cursor-pointer items-center justify-center rounded-full text-gi-primary hover:bg-gi-primary/10 ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
        >
          <span
            aria-hidden="true"
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
            style={getIconMaskStyle(closeIcon)}
          />
        </button>
      </div>
    </div>
  );
};
