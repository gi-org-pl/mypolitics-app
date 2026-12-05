import { AVATAR_COLOR_SLOTS } from "@/constants/avatar/avatarColors";
import { AVATAR_HEAD_DRAWINGS } from "@/constants/avatar/avatarHeadDrawings";
import { AVATAR_OUTFIT_DRAWINGS } from "@/constants/avatar/avatarOutfitDrawings";
import { AVATAR_PART_SLOTS } from "@/constants/avatar/avatarParts";
import type { AvatarConfig } from "@/types/avatar";
import { getAvatarPartPaints } from "@/utils/avatar/drawing/getAvatarPartPaints";
import { pickAvatarPart } from "@/utils/avatar/drawing/pickAvatarPart";

import { AVATAR_PART_TABS } from "../AvatarParts.constants";
import type { AvatarPartTab } from "../AvatarParts.types";

const DRAWINGS = { ...AVATAR_HEAD_DRAWINGS, ...AVATAR_OUTFIT_DRAWINGS };

// The tabs of the part editor for this avatar: in each, the parts its style
// and preset draw, then the colours - all of a tab that has no parts (the
// skin), else only those the chosen parts are drawn in (a tie's colour only
// with a tie). A tab with nothing to choose is left out: facial hair for K,
// everything but the face, hair and facial hair for style 04, all for 05.
export const getAvatarPartTabs = (config: AvatarConfig): AvatarPartTab[] =>
  AVATAR_PART_TABS.map(({ id, label }) => {
    const slots = Object.entries(AVATAR_PART_SLOTS).filter(
      ([, slot]) => slot.tab === id,
    );
    const parts = slots
      .filter(
        ([, { styles, presets }]) =>
          styles.includes(config.style) && presets.includes(config.preset),
      )
      .map(([slot]) => slot);
    const paints = parts.flatMap((slot) => {
      const drawing = pickAvatarPart(config, slot, DRAWINGS[slot]);

      return drawing ? getAvatarPartPaints(drawing) : [];
    });
    const colors = Object.entries(AVATAR_COLOR_SLOTS)
      .filter(
        ([slot, { tab, styles }]) =>
          tab === id &&
          styles.includes(config.style) &&
          (slots.length === 0 ||
            paints.includes(slot) ||
            paints.includes(`${slot}Shade`)),
      )
      .map(([slot]) => slot);

    return { id, label, parts, colors };
  }).filter(({ parts, colors }) => parts.length > 0 || colors.length > 0);
