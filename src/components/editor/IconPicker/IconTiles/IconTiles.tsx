import { useLingui } from "@lingui/react/macro";

import { getOrientationIconName } from "@/utils/orientation-icon/getOrientationIconName";
import { isOrientationIconId } from "@/utils/orientation-icon/isOrientationIconId";

import { IconTile } from "../IconTile/IconTile";
import type { IconTilesProps } from "./IconTiles.types";

// A row of icon tiles that wraps, 8 px apart, each named in the reader's
// language. An id that is not in the set is left out.
export const IconTiles = ({
  icons,
  color,
  value,
  usedIcons,
  onChoose,
}: IconTilesProps) => {
  const { i18n } = useLingui();

  return (
    <div className="flex flex-wrap gap-2">
      {icons.filter(isOrientationIconId).map((icon) => (
        <IconTile
          key={icon}
          icon={icon}
          label={getOrientationIconName(icon, i18n.locale)}
          color={color}
          isChosen={icon === value}
          isUsed={usedIcons.includes(icon)}
          onChoose={onChoose}
        />
      ))}
    </div>
  );
};
