import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import resetIcon from "@/assets/icons/reset.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { WithdrawReviewButtonProps } from "./WithdrawReviewButton.types";

// "Wycofaj, aby edytować": in place of sending while the quiz waits for
// review.
export const WithdrawReviewButton = ({
  onWithdraw,
}: WithdrawReviewButtonProps) => (
  <Button
    type="outlined"
    variant="primary"
    onClick={onWithdraw}
    LeftIcon={
      <span
        aria-hidden
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
        style={getIconMaskStyle(resetIcon)}
      />
    }
    className={`h-12 w-full border-gi-dark-ash bg-white px-5 text-base leading-4.75 font-bold text-gi-primary md:h-10 md:w-auto md:px-4 ${FOCUS_CLASS_NAME}`}
  >
    <Trans>Wycofaj, aby edytować</Trans>
  </Button>
);
