import { Trans } from "@lingui/react/macro";

import saveIcon from "@/assets/icons/save.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

// Says that the answers are saved in the browser. It never changes, so
// nothing on the page draws the eye after an answer.
export const SurveySavedNote = () => (
  <p className="flex min-w-0 items-center gap-2">
    <span
      aria-hidden="true"
      className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain forced-colors:bg-[CanvasText]`}
      style={getIconMaskStyle(saveIcon)}
    />
    <Trans>Zapisano lokalnie</Trans>
  </p>
);
