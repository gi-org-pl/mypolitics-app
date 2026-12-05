import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import compareMarksIcon from "@/assets/icons/compare-marks.svg";
import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { OrientationDetailsDialogActionsProps } from "../OrientationDetailsDialog.types";

// The foot of the card: "Porównaj", with the icon of two orientation marks
// (a filled one cut by a ring), which starts the comparison of the result
// with this orientation.
export const OrientationDetailsDialogActions = ({
  onCompare,
}: OrientationDetailsDialogActionsProps) => {
  const { t } = useLingui();

  return (
    <Button
      type="primary"
      variant="primary"
      onClick={onCompare}
      className={`w-full gap-2 ${TALL_BUTTON_CLASS_NAME}`}
    >
      <span
        aria-hidden="true"
        data-testid="orientation-details-compare-icon"
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
        style={getIconMaskStyle(compareMarksIcon)}
      />
      {t`Porównaj`}
    </Button>
  );
};
