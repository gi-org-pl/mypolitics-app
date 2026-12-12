import { ORIENTATION_ICON_BOXES } from "@/constants/orientation-icon/orientationIconBoxes";
import {
  ORIENTATION_ICON_FILL,
  ORIENTATION_ICON_SIZE,
  ORIENTATION_ICONS,
  type OrientationIconId,
} from "@/constants/orientation-icon/orientationIcons";
import { isLightColor } from "@/utils/color/isLightColor";

const round = (value: number) => Math.round(value * 10) / 10;

const isOrientationIconId = (value: string): value is OrientationIconId =>
  Object.hasOwn(ORIENTATION_ICONS, value);

// The image of an orientation whose image is the id of an icon of the set
// (`ORIENTATION_ICONS`): the icon as a glyph written into the address, on a
// square with the icon's own shape in its middle covering the same share of
// it (`ORIENTATION_ICON_FILL`) whatever the shape, so that every place that
// fits an orientation's image to its disc draws the icon centred and in the
// same proportion on a disc of every size.
// The glyph is white, and black on a light colour, as a chip or a trait pill
// darkens a glyph on one. The markup is the app's own; nothing is fetched.
// Anything that is not such an id gives nothing.
export const toOrientationIconUrl = (
  value?: string,
  color?: string,
): string | undefined => {
  const id = value?.trim();

  if (id === undefined || !isOrientationIconId(id)) return undefined;

  const [x, y, width, height] = ORIENTATION_ICON_BOXES[id];
  const side = round(Math.max(width, height) / ORIENTATION_ICON_FILL);
  const left = round(x + width / 2 - side / 2);
  const top = round(y + height / 2 - side / 2);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${left} ${top} ${side} ${side}" width="${ORIENTATION_ICON_SIZE}" height="${ORIENTATION_ICON_SIZE}" color="${isLightColor(color) ? "#000" : "#fff"}" fill="currentColor">${ORIENTATION_ICONS[id].body}</svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};
