import {
  AVATAR_FIGURE_SHIFT,
  AVATAR_SILHOUETTE_BODY_PATH,
  AVATAR_SILHOUETTE_BODY_SHARE,
  AVATAR_SILHOUETTE_HEAD_SHARE,
  AVATAR_SILHOUETTE_INK,
  AVATAR_VIEW_BOX,
} from "@/constants/avatar/avatarDrawing";
import {
  AVATAR_FIGURE_SHAPES,
  AVATAR_HEAD_DRAWINGS,
} from "@/constants/avatar/avatarHeadDrawings";
import type { AvatarConfig } from "@/types/avatar";
import { mixColors } from "@/utils/color/mixColors";

import { drawAvatarBadge } from "./drawAvatarBadge";
import { drawAvatarPart } from "./drawAvatarPart";
import { fillAvatarPaints } from "./fillAvatarPaints";
import { pickAvatarPart } from "./pickAvatarPart";

// Style 04, the silhouette: the figure without a face, in dark shades of the disc
// colour - its face shape, hair and facial hair (stubble is not drawn) - with
// the symbol as the badge.
export const drawAvatarStyle04 = (config: AvatarConfig, disc: string) => {
  const head = AVATAR_HEAD_DRAWINGS;
  // The disc is a hex colour (`useAvatarDrawing`); were it not, the
  // silhouette takes the disc colour as it is.
  const body =
    mixColors(disc, AVATAR_SILHOUETTE_INK, AVATAR_SILHOUETTE_BODY_SHARE) ??
    disc;
  const skin =
    mixColors(disc, AVATAR_SILHOUETTE_INK, AVATAR_SILHOUETTE_HEAD_SHARE) ??
    disc;
  const paints = { skin, skinShade: skin, hair: body, facialHair: body };
  const part = (slot: string, drawings: typeof head.face) =>
    drawAvatarPart(pickAvatarPart(config, slot, drawings), paints);
  const hairBack = pickAvatarPart(config, "hairBack", head.hairBack);
  const facialHair = pickAvatarPart(config, "facialHair", head.facialHair);
  const figure = [
    drawAvatarPart(hairBack, paints),
    fillAvatarPaints(AVATAR_FIGURE_SHAPES.neck, paints),
    `<path d="${AVATAR_SILHOUETTE_BODY_PATH}" fill="${body}"/>`,
    hairBack === undefined || hairBack.showsEars
      ? fillAvatarPaints(AVATAR_FIGURE_SHAPES.ears, paints)
      : "",
    part("face", head.face),
    facialHair?.inSilhouette === false
      ? ""
      : drawAvatarPart(facialHair, paints),
    part("hair", head.hair),
    part("hairFront", head.hairFront),
  ].join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${AVATAR_VIEW_BOX}"><defs><clipPath id="disc"><circle cx="16" cy="16" r="16"/></clipPath></defs><circle cx="16" cy="16" r="16" fill="${disc}"/><g clip-path="url(#disc)"><g transform="${AVATAR_FIGURE_SHIFT}">${figure}</g></g>${drawAvatarBadge(disc, config.symbol, "disc")}</svg>`;
};
