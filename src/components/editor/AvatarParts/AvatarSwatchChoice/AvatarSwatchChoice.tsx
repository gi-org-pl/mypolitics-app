import { RadioGroup } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { AVATAR_COLOR_SLOTS } from "@/constants/avatar/avatarColors";
import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";

import {
  AVATAR_SLOT_LABELS,
  AVATAR_SWATCH_LABELS,
  DEFAULT_SWATCH,
  DEFAULT_SWATCH_LABEL,
  SWATCH_NAME_CLASS_NAME,
  SWATCH_ROW_CLASS_NAME,
  SWATCHES_CLASS_NAME,
} from "../AvatarParts.constants";
import { withAvatarColor } from "../utils/withAvatarColor";
import type { AvatarSwatchChoiceProps } from "./AvatarSwatchChoice.types";
import { SwatchDot } from "./SwatchDot/SwatchDot";

// One colour of the figure: a dot per swatch, the chosen one ringed - the
// last section of its tab, named above the dots where the tab has more than
// one colour (a suit's own and the shirt's under it). A colour the preset
// does not set (a trim, a collar, a tie's) starts with "no colour of its
// own", which takes the colour back out: the part is drawn as it is by
// default again. It is Athena's radio group with each radio hidden in its
// dot.
export const AvatarSwatchChoice = ({
  slot,
  config,
  isNamed = false,
  onChange,
}: AvatarSwatchChoiceProps) => {
  const { i18n } = useLingui();
  const nameId = useId();
  const name = i18n._(AVATAR_SLOT_LABELS[`color.${slot}`]);
  const presetColor = AVATAR_PRESETS[config.preset].colors[slot];
  const chosen = config.colors[slot] ?? presetColor ?? DEFAULT_SWATCH;
  const dots = [
    ...(presetColor === undefined
      ? [{ swatch: DEFAULT_SWATCH, name: i18n._(DEFAULT_SWATCH_LABEL) }]
      : []),
    ...Object.entries(AVATAR_COLOR_SLOTS[slot].swatches).map(
      ([swatch, { base }]) => ({
        swatch,
        base,
        name: i18n._(AVATAR_SWATCH_LABELS[swatch]),
      }),
    ),
  ];

  return (
    <div className={SWATCH_ROW_CLASS_NAME}>
      {isNamed && (
        <span id={nameId} className={SWATCH_NAME_CLASS_NAME}>
          {name}
        </span>
      )}
      <RadioGroup
        orientation="horizontal"
        aria-label={isNamed ? undefined : name}
        aria-labelledby={isNamed ? nameId : undefined}
        value={chosen}
        onValueChange={(swatch) =>
          onChange(withAvatarColor(config, slot, swatch))
        }
        className={SWATCHES_CLASS_NAME}
      >
        {dots.map((dot) => (
          <SwatchDot
            key={dot.swatch}
            {...dot}
            isChosen={dot.swatch === chosen}
          />
        ))}
      </RadioGroup>
    </div>
  );
};
