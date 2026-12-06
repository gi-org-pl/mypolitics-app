import { RadioGroup } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import type { AvatarStyle } from "@/types/avatar";

import {
  AVATAR_STYLE_OPTIONS,
  STYLE_TILES_CLASS_NAME,
} from "./AvatarStyleSelect.constants";
import type { AvatarStyleSelectProps } from "./AvatarStyleSelect.types";
import { AvatarStyleTile } from "./AvatarStyleTile/AvatarStyleTile";

// The style of an orientation's avatar, chosen by looking: one tile per
// style with this orientation's avatar drawn in it. It is Athena's radio
// group - arrows move between the tiles - with each radio hidden inside its
// tile, which is its label.
export const AvatarStyleSelect = ({
  labelledBy,
  config,
  color,
  onChange,
}: AvatarStyleSelectProps) => {
  const { i18n } = useLingui();

  return (
    <RadioGroup
      orientation="horizontal"
      aria-labelledby={labelledBy}
      value={config.style}
      onValueChange={(style) => onChange(style as AvatarStyle)}
      className={STYLE_TILES_CLASS_NAME}
    >
      {AVATAR_STYLE_OPTIONS.map(({ style, label }) => (
        <AvatarStyleTile
          key={style}
          style={style}
          label={i18n._(label)}
          config={config}
          color={color}
          isChosen={style === config.style}
        />
      ))}
    </RadioGroup>
  );
};
