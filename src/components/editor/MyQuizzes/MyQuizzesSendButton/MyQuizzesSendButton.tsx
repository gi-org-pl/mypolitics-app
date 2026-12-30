import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import sendIcon from "@/assets/icons/send.svg";
import { COMPACT_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { MyQuizzesSendButtonProps } from "./MyQuizzesSendButton.types";

// The way to choosing several quizzes and sending them for review at once,
// beside the filters of the author's list.
export const MyQuizzesSendButton = ({
  isLoading,
  isDisabled,
  onOpen,
}: MyQuizzesSendButtonProps) => (
  <Button
    type="outlined"
    variant="primary"
    isLoading={isLoading}
    disabled={isDisabled}
    onClick={onOpen}
    LeftIcon={
      <span
        aria-hidden="true"
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
        style={getIconMaskStyle(sendIcon)}
      />
    }
    className={`${COMPACT_BUTTON_CLASS_NAME} shrink-0 gap-2 self-start border-gi-primary/20 bg-white text-gi-primary`}
  >
    <Trans>Wyślij kilka</Trans>
  </Button>
);
