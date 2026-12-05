import { RadioGroup, RadioGroupItem } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import type { CSSProperties } from "react";

import { AVATAR_COLOR_SLOTS } from "@/constants/avatar/avatarColors";
import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";

import {
  AVATAR_SLOT_LABELS,
  AVATAR_SWATCH_LABELS,
  CHOSEN_SWATCH_CLASS_NAME,
  OTHER_SWATCH_CLASS_NAME,
  SWATCH_CLASS_NAME,
  SWATCH_DOT_CLASS_NAME,
  SWATCHES_CLASS_NAME,
} from "../AvatarParts.constants";
import type { AvatarSwatchChoiceProps } from "./AvatarSwatchChoice.types";

// One colour of the figure: a dot per swatch, the chosen one ringed - the
// last section of its tab. It is Athena's radio group with each radio hidden
// in its dot.
export const AvatarSwatchChoice = ({
  slot,
  config,
  onChange,
}: AvatarSwatchChoiceProps) => {
  const { i18n } = useLingui();
  const chosen =
    config.colors[slot] ?? AVATAR_PRESETS[config.preset].colors[slot];

  return (
    <RadioGroup
      orientation="horizontal"
      aria-label={i18n._(AVATAR_SLOT_LABELS[`color.${slot}`])}
      value={chosen ?? ""}
      onValueChange={(swatch) =>
        onChange({ ...config, colors: { ...config.colors, [slot]: swatch } })
      }
      className={SWATCHES_CLASS_NAME}
    >
      {Object.entries(AVATAR_COLOR_SLOTS[slot].swatches).map(
        ([swatch, { base }]) => (
          <label
            key={swatch}
            title={i18n._(AVATAR_SWATCH_LABELS[swatch])}
            className={`${SWATCH_CLASS_NAME} ${swatch === chosen ? CHOSEN_SWATCH_CLASS_NAME : OTHER_SWATCH_CLASS_NAME}`}
          >
            <RadioGroupItem
              value={swatch}
              aria-label={i18n._(AVATAR_SWATCH_LABELS[swatch])}
              className="sr-only"
            />
            <span
              aria-hidden
              className={SWATCH_DOT_CLASS_NAME}
              style={{ "--swatch": base } as CSSProperties}
            />
          </label>
        ),
      )}
    </RadioGroup>
  );
};
