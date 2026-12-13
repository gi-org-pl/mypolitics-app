import { ORIENTATION_ICON_BOXES } from "@/constants/orientation-icon/orientationIconBoxes";
import { ORIENTATION_ICONS } from "@/constants/orientation-icon/orientationIcons";
import { isLightColor } from "@/utils/color/isLightColor";
import { DEFAULT_ORIENTATION_ICON } from "@/utils/orientation-icon/getNameIcon";
import { toAvatarSymbolIcon } from "@/utils/orientation-icon/toAvatarSymbolIcon";

const round = (value: number) => Math.round(value * 100_000) / 100_000;

// The symbol of an avatar - an icon of the app's set - as a glyph centred on
// a point of the avatar, its own shape (`ORIENTATION_ICON_BOXES`) `side`
// long along its longer side: white, and black on a light `color`, as the
// app draws an icon on an orientation's disc. An unknown symbol is drawn as
// the default icon.
export const drawAvatarSymbol = (
  symbol: string,
  centre: number,
  side: number,
  color: string,
) => {
  const id = toAvatarSymbolIcon(symbol) ?? DEFAULT_ORIENTATION_ICON;
  const [x, y, width, height] = ORIENTATION_ICON_BOXES[id];
  const scale = side / Math.max(width, height);

  return `<g transform="translate(${centre} ${centre}) scale(${round(scale)}) translate(${round(-(x + width / 2))} ${round(-(y + height / 2))})" color="${isLightColor(color) ? "#000" : "#fff"}" fill="currentColor">${ORIENTATION_ICONS[id].body}</g>`;
};
