import { Trans } from "@lingui/react/macro";

import saveIcon from "@/assets/icons/save.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { INFO_ICON_CLASS_NAME } from "../SurveyInfo.constants";

// Says that the answers are saved in the browser. It never changes, so
// nothing on the page draws the eye after an answer.
export const SurveySavedNote = () => (
  <p className="flex min-w-0 items-center gap-2 font-bold">
    <span
      aria-hidden="true"
      className={`${ICON_MASK_CLASS_NAME} size-4 ${INFO_ICON_CLASS_NAME} mask-contain forced-colors:bg-[CanvasText]`}
      style={getIconMaskStyle(saveIcon)}
    />
    <Trans>Zapisano lokalnie</Trans>
  </p>
);
