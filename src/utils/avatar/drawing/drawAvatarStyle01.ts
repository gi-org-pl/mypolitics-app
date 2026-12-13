import { CLOTHING_SWATCHES } from "@/constants/avatar/avatarColors";
import {
  AVATAR_FIGURE_SHIFT,
  AVATAR_VIEW_BOX,
} from "@/constants/avatar/avatarDrawing";
import {
  AVATAR_FIGURE_SHAPES,
  AVATAR_HEAD_DRAWINGS,
} from "@/constants/avatar/avatarHeadDrawings";
import {
  AVATAR_BODY_PATH,
  AVATAR_OUTFIT_DRAWINGS,
  AVATAR_SYMBOL_OUTFITS,
} from "@/constants/avatar/avatarOutfitDrawings";
import type { AvatarConfig } from "@/types/avatar";
import { toAvatarSymbolIcon } from "@/utils/orientation-icon/toAvatarSymbolIcon";
import { drawAvatarBadge } from "./drawAvatarBadge";
import { drawAvatarPart } from "./drawAvatarPart";
import { fillAvatarPaints } from "./fillAvatarPaints";
import { getAvatarPaints } from "./getAvatarPaints";
import { pickAvatarPart } from "./pickAvatarPart";

const DISC_CLIP = `<circle cx="16" cy="16" r="16"/>`;

// Style 01, the figure: in its parts and colours on the disc, left of
// the centre, with the symbol as the badge. A symbol that is clothing (the
// cross, the bow tie, the striped tie) is also worn. The layers are drawn
// in the avatar system's order: hair behind the head, neck, top, neckwear,
// chest piece, then the head with its features.
export const drawAvatarStyle01 = (config: AvatarConfig, disc: string) => {
  const head = AVATAR_HEAD_DRAWINGS;
  const outfit = AVATAR_OUTFIT_DRAWINGS;
  const paints = getAvatarPaints(config);
  const part = (slot: string, drawings: typeof head.face) =>
    drawAvatarPart(pickAvatarPart(config, slot, drawings), paints);
  const icon = toAvatarSymbolIcon(config.symbol);
  const worn =
    icon && Object.hasOwn(AVATAR_SYMBOL_OUTFITS, icon)
      ? AVATAR_SYMBOL_OUTFITS[icon][config.preset]
      : undefined;
  const hairBack = pickAvatarPart(config, "hairBack", head.hairBack);
  const top = pickAvatarPart(config, "top", outfit.top);
  const facialHair = pickAvatarPart(config, "facialHair", head.facialHair);
  const neckwear = worn?.neck
    ? drawAvatarPart(outfit.neck[worn.neck.part], {
        ...paints,
        ...(worn.neck.color && {
          neck: CLOTHING_SWATCHES[worn.neck.color].base,
        }),
      })
    : part("neck", outfit.neck);
  const figure = [
    drawAvatarPart(hairBack, paints),
    fillAvatarPaints(AVATAR_FIGURE_SHAPES.neck, paints),
    drawAvatarPart(top, paints),
    neckwear,
    worn?.chest ? drawAvatarPart(outfit.chest[worn.chest], paints) : "",
    hairBack === undefined || hairBack.showsEars
      ? fillAvatarPaints(AVATAR_FIGURE_SHAPES.ears, paints)
      : "",
    part("face", head.face),
    fillAvatarPaints(AVATAR_FIGURE_SHAPES.nose, paints),
    drawAvatarPart(facialHair, paints),
    part("hair", head.hair),
    part("hairFront", head.hairFront),
    fillAvatarPaints(AVATAR_FIGURE_SHAPES.brows, paints),
    AVATAR_FIGURE_SHAPES.eyes,
    facialHair?.mouth ?? part("mouth", outfit.mouth),
    part("glasses", outfit.glasses),
    part("earrings", outfit.earrings),
  ].join("");
  const bodyClip = top?.clipsBody
    ? `<clipPath id="body"><path d="${AVATAR_BODY_PATH}"/></clipPath>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${AVATAR_VIEW_BOX}"><defs>${bodyClip}<clipPath id="figure">${DISC_CLIP}</clipPath><clipPath id="disc">${DISC_CLIP}</clipPath></defs><circle cx="16" cy="16" r="16" fill="${disc}"/><g clip-path="url(#figure)"><g transform="${AVATAR_FIGURE_SHIFT}"><g>${figure}</g></g></g>${drawAvatarBadge(disc, config.symbol, "disc")}</svg>`;
};
