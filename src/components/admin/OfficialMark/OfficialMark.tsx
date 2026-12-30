import { useLingui } from "@lingui/react/macro";

import verifiedIcon from "@/assets/icons/verified.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

// The mark of a quiz of myPolitics itself, beside its title.
export const OfficialMark = () => {
  const { t } = useLingui();

  return (
    <span
      role="img"
      aria-label={t`Oficjalny quiz`}
      title={t`Oficjalny quiz`}
      className={`${ICON_MASK_CLASS_NAME} size-5 text-mp-blue mask-contain forced-colors:bg-[color:CanvasText]`}
      style={getIconMaskStyle(verifiedIcon)}
    />
  );
};
