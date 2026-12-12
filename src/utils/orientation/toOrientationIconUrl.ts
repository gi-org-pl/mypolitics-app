import {
  ORIENTATION_ICON_GRID,
  ORIENTATION_ICON_HEIGHT,
  ORIENTATION_ICONS,
  type OrientationIconId,
} from "@/constants/orientation-icon/orientationIcons";
import { isLightColor } from "@/utils/color/isLightColor";

const isOrientationIconId = (value: string): value is OrientationIconId =>
  Object.hasOwn(ORIENTATION_ICONS, value);

// The image of an orientation whose image is the id of an icon of the set
// (`ORIENTATION_ICONS`): the icon as a glyph written into the address, sized
// as the icons of the identity quiz are, so that every place that draws an
// orientation's image draws it as theirs - whole, on the disc of its colour.
// The glyph is white, and black on a light colour, as a chip or a trait pill
// darkens a glyph on one. The markup is the app's own; nothing is fetched.
// Anything that is not such an id gives nothing.
export const toOrientationIconUrl = (
  value?: string,
  color?: string,
): string | undefined => {
  const id = value?.trim();

  if (id === undefined || !isOrientationIconId(id)) return undefined;

  const { width, body } = ORIENTATION_ICONS[id];
  const scale = ORIENTATION_ICON_HEIGHT / ORIENTATION_ICON_GRID;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${ORIENTATION_ICON_GRID}" width="${Math.round(width * scale * 100) / 100}" height="${ORIENTATION_ICON_HEIGHT}" color="${isLightColor(color) ? "#000" : "#fff"}" fill="currentColor">${body}</svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};
