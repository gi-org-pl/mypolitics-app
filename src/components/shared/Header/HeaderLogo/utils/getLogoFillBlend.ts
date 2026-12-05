import {
  LOGO_BLEND_COLOUR_SPACE,
  LOGO_COLOUR_TOKEN_PREFIX,
  LOGO_FILL_CLASS_PREFIX,
} from "../HeaderLogo.constants";
import type { LogoFillBlend } from "../HeaderLogo.types";

const getTokenColour = (fillClassName: string) =>
  `var(${fillClassName.replace(LOGO_FILL_CLASS_PREFIX, LOGO_COLOUR_TOKEN_PREFIX)})`;

// The colour a given share of the way from one fill class to another, as a
// CSS colour made of the two tokens: `share` 0 is the first, 1 the second.
// There is no blend - only a class - at either end or between two equal
// classes.
export const getLogoFillBlend = ({
  fromClassName,
  toClassName,
  share,
}: LogoFillBlend): string | undefined => {
  if (share <= 0 || share >= 1 || fromClassName === toClassName) {
    return undefined;
  }

  const toPercentage = Number((share * 100).toFixed(2));

  return `color-mix(in ${LOGO_BLEND_COLOUR_SPACE}, ${getTokenColour(toClassName)} ${toPercentage}%, ${getTokenColour(fromClassName)})`;
};
