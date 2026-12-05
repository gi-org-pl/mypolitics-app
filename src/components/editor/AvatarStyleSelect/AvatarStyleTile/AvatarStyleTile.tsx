import { RadioGroupItem } from "@gi-org-pl/athena";

import { AvatarRenderer } from "@/components/shared/AvatarRenderer/AvatarRenderer";

import {
  CHOSEN_STYLE_TILE_CLASS_NAME,
  OTHER_STYLE_TILE_CLASS_NAME,
  STYLE_TILE_CLASS_NAME,
} from "../AvatarStyleSelect.constants";
import type { AvatarStyleTileProps } from "./AvatarStyleTile.types";

// One tile of the style choice: the orientation's avatar in this style over
// the style's name. The tile is the label of its radio, which is hidden.
export const AvatarStyleTile = ({
  style,
  label,
  config,
  color,
  isChosen,
}: AvatarStyleTileProps) => (
  <label
    className={`${STYLE_TILE_CLASS_NAME} ${isChosen ? CHOSEN_STYLE_TILE_CLASS_NAME : OTHER_STYLE_TILE_CLASS_NAME}`}
  >
    <RadioGroupItem value={style} className="sr-only" />
    <AvatarRenderer config={{ ...config, style }} color={color} size={48} />
    {label}
  </label>
);
