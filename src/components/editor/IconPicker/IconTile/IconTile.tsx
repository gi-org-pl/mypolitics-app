import { useLingui } from "@lingui/react/macro";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";

import type { IconTileProps } from "./IconTile.types";

// One icon to choose, drawn as takers will see it: on a disc of the
// orientation's colour, inside a ring that is dark for the chosen one. An
// icon another orientation has is faded, and its name says so.
export const IconTile = ({
  icon,
  label,
  color,
  isChosen,
  isUsed,
  onChoose,
}: IconTileProps) => {
  const { t } = useLingui();

  return (
    <button
      type="button"
      aria-pressed={isChosen}
      aria-label={isUsed ? t`${label} (ma ją inna orientacja)` : label}
      title={label}
      onClick={() => onChoose(icon)}
      className={`flex size-11 shrink-0 cursor-pointer rounded-full border-2 p-0.5 ${isChosen ? "border-gi-primary" : "border-transparent hover:border-gi-dark-ash"} ${isUsed && !isChosen ? "opacity-40" : ""} ${FOCUS_CLASS_NAME}`}
    >
      <OrientationAvatar
        imageUrl={toOrientationIconUrl(icon, color)}
        color={color}
        size="fill"
      />
    </button>
  );
};
