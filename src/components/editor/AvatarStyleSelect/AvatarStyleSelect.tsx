import { RadioGroup, RadioGroupItem } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { AvatarRenderer } from "@/components/shared/AvatarRenderer/AvatarRenderer";
import type { AvatarStyle } from "@/types/avatar";

import {
  AVATAR_STYLE_OPTIONS,
  CHOSEN_STYLE_TILE_CLASS_NAME,
  OTHER_STYLE_TILE_CLASS_NAME,
  STYLE_TILE_CLASS_NAME,
  STYLE_TILES_CLASS_NAME,
} from "./AvatarStyleSelect.constants";
import type { AvatarStyleSelectProps } from "./AvatarStyleSelect.types";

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
        <label
          key={style}
          className={`${STYLE_TILE_CLASS_NAME} ${style === config.style ? CHOSEN_STYLE_TILE_CLASS_NAME : OTHER_STYLE_TILE_CLASS_NAME}`}
        >
          <RadioGroupItem value={style} className="sr-only" />
          <AvatarRenderer
            config={{ ...config, style }}
            color={color}
            size={48}
          />
          {i18n._(label)}
        </label>
      ))}
    </RadioGroup>
  );
};
