import { RadioGroupItem } from "@gi-org-pl/athena";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";

import {
  CHOSEN_STYLE_TILE_CLASS_NAME,
  OTHER_STYLE_TILE_CLASS_NAME,
  STYLE_TILE_CLASS_NAME,
} from "../AvatarStyleSelect.constants";
import type { AvatarStyleTileProps } from "./AvatarStyleTile.types";

// One tile of the choice: the orientation as this choice draws it, at
// 48 px, over the choice's name. The tile is the label of its radio, which
// is hidden.
export const AvatarStyleTile = ({
  value,
  label,
  look,
  color,
  isChosen,
}: AvatarStyleTileProps) => (
  <label
    className={`${STYLE_TILE_CLASS_NAME} ${isChosen ? CHOSEN_STYLE_TILE_CLASS_NAME : OTHER_STYLE_TILE_CLASS_NAME}`}
  >
    <RadioGroupItem value={value} className="sr-only" />
    <span className="flex size-12">
      <OrientationAvatar {...look} color={color} size="fill" />
    </span>
    {label}
  </label>
);
