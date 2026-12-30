import { Button, Checkbox } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import { MyQuizAlert } from "@/components/editor/MyQuizAlert/MyQuizAlert";
import {
  TALL_BUTTON_CLASS_NAME,
  TALL_OUTLINED_BUTTON_CLASS_NAME,
} from "@/constants/button";
import {
  MY_QUIZ_CHECKBOX_CLASS_NAME,
  MY_QUIZ_FAILURE_MESSAGES,
  MY_QUIZ_FAILURE_REASON_MESSAGES,
} from "@/constants/my-quizzes";
import { useBottomBarSpace } from "@/utils/dom/useBottomBarSpace";

import type { MyQuizzesSendBarProps } from "./MyQuizzesSendBar.types";
import { MyQuizzesSendProgress } from "./MyQuizzesSendProgress/MyQuizzesSendProgress";

// The bar at the bottom of the screen while quizzes are chosen for review:
// all of them at once, back to the list, and the send with how many go. It
// turns into the progress of the batch, and says above its buttons why a
// batch stopped.
export const MyQuizzesSendBar = ({
  chosenCount,
  isAllChosen,
  isDisabled,
  progress,
  stop,
  onToggleAll,
  onCancel,
  onSend,
  onDismissStop,
}: MyQuizzesSendBarProps) => {
  const { t, i18n } = useLingui();
  const ref = useBottomBarSpace();

  return (
    <div
      ref={ref}
      role="group"
      aria-label={t`Wyślij do sprawdzenia`}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-gi-ash bg-white px-4 py-3"
    >
      <div className="mx-auto flex w-full max-w-300 flex-col gap-3">
        {stop && (
          <MyQuizAlert
            message={i18n._(
              MY_QUIZ_FAILURE_REASON_MESSAGES.send?.[stop] ??
                MY_QUIZ_FAILURE_MESSAGES.send,
            )}
            isFramed
            onDismiss={onDismissStop}
          />
        )}
        {progress ? (
          <MyQuizzesSendProgress progress={progress} />
        ) : (
          <div className="flex items-center justify-end gap-2">
            {isAllChosen !== undefined && (
              <label className="mr-auto flex min-h-12 min-w-0 cursor-pointer items-center gap-2 pr-2 text-sm leading-5 font-bold text-gi-primary">
                <Checkbox
                  size="big"
                  checked={isAllChosen}
                  onCheckedChange={onToggleAll}
                  className={MY_QUIZ_CHECKBOX_CLASS_NAME}
                />
                <Trans>Wszystkie</Trans>
              </label>
            )}
            <Button
              type="outlined"
              variant="primary"
              onClick={onCancel}
              className={TALL_OUTLINED_BUTTON_CLASS_NAME}
            >
              <Trans>Anuluj</Trans>
            </Button>
            <Button
              type="primary"
              variant="primary"
              disabled={isDisabled || chosenCount === 0}
              onClick={onSend}
              className={TALL_BUTTON_CLASS_NAME}
            >
              {chosenCount > 0 ? (
                <Trans>Wyślij {chosenCount}</Trans>
              ) : (
                <Trans>Wyślij</Trans>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
