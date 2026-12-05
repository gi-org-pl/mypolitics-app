import { RadioGroup, RadioGroupItem } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { AvatarRenderer } from "@/components/shared/AvatarRenderer/AvatarRenderer";
import { AVATAR_PART_SLOTS, NO_PART } from "@/constants/avatar/avatarParts";
import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";

import {
  AVATAR_PART_LABELS,
  AVATAR_SLOT_LABELS,
  CHOSEN_THUMBNAIL_CLASS_NAME,
  NO_PART_LABEL,
  OTHER_THUMBNAIL_CLASS_NAME,
  THUMBNAIL_CLASS_NAME,
  THUMBNAILS_CLASS_NAME,
} from "../AvatarParts.constants";
import { withAvatarPart } from "../utils/withAvatarPart";
import type { AvatarPartChoiceProps } from "./AvatarPartChoice.types";

// One part of the figure, chosen by looking: a thumbnail per option, each
// the real avatar with only this part changed (the none option first for a part that
// may be left out). It is Athena's radio group with each radio hidden in its
// thumbnail.
export const AvatarPartChoice = ({
  slot,
  config,
  color,
  onChange,
}: AvatarPartChoiceProps) => {
  const { i18n } = useLingui();
  const { options, optional } = AVATAR_PART_SLOTS[slot];
  const thumbnails = [...(optional ? [NO_PART] : []), ...options].map(
    (part) => ({
      part,
      name: i18n._(
        part === NO_PART ? NO_PART_LABEL : AVATAR_PART_LABELS[slot][part],
      ),
    }),
  );
  const chosen =
    config.parts[slot] ??
    (optional ? NO_PART : AVATAR_PRESETS[config.preset].parts[slot]);

  return (
    <RadioGroup
      orientation="horizontal"
      aria-label={i18n._(AVATAR_SLOT_LABELS[slot])}
      value={chosen ?? ""}
      onValueChange={(part) => onChange(withAvatarPart(config, slot, part))}
      className={THUMBNAILS_CLASS_NAME}
    >
      {thumbnails.map(({ part, name }) => (
        <label
          key={part}
          title={name}
          className={`${THUMBNAIL_CLASS_NAME} ${part === chosen ? CHOSEN_THUMBNAIL_CLASS_NAME : OTHER_THUMBNAIL_CLASS_NAME}`}
        >
          <RadioGroupItem value={part} aria-label={name} className="sr-only" />
          <AvatarRenderer
            config={withAvatarPart(config, slot, part)}
            color={color}
            size={48}
          />
        </label>
      ))}
    </RadioGroup>
  );
};
