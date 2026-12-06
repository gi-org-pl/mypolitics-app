import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import diceIcon from "@/assets/icons/dice.svg";
import { SegmentedChoice } from "@/components/shared/SegmentedChoice/SegmentedChoice";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import type { AvatarPreset } from "@/types/avatar";
import { applyAvatarPreset } from "@/utils/avatar/config/applyAvatarPreset";
import { randomizeAvatar } from "@/utils/avatar/config/randomizeAvatar";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  PARTS_HEAD_CLASS_NAME,
  PRESET_CHOICE_CLASS_NAME,
  RANDOM_BUTTON_CLASS_NAME,
} from "../AvatarParts.constants";
import type { AvatarPartsHeadProps } from "./AvatarPartsHead.types";

// The head of the part editor: its name, the M / K presets (choosing one
// applies its parts and colours) and the random action (random parts and colours; the
// style, the preset and the symbol stay).
export const AvatarPartsHead = ({
  headingId,
  config,
  onChange,
}: AvatarPartsHeadProps) => {
  const { t } = useLingui();
  const presetNameId = useId();

  return (
    <div className={PARTS_HEAD_CLASS_NAME}>
      <span
        id={headingId}
        className="mr-auto text-sm leading-4.5 font-bold text-gi-primary"
      >
        {t`Wygląd postaci`}
      </span>
      <span id={presetNameId} className="sr-only">
        {t`Postać jako`}
      </span>
      <div className={PRESET_CHOICE_CLASS_NAME}>
        <SegmentedChoice
          labelledBy={presetNameId}
          options={[
            {
              id: "m",
              label: (
                <>
                  <span aria-hidden>{t`M`}</span>
                  <span className="sr-only">{t`mężczyzna`}</span>
                </>
              ),
            },
            {
              id: "f",
              label: (
                <>
                  <span aria-hidden>{t`K`}</span>
                  <span className="sr-only">{t`kobieta`}</span>
                </>
              ),
            },
          ]}
          value={config.preset}
          onChange={(preset) =>
            onChange(applyAvatarPreset(config, preset as AvatarPreset))
          }
        />
      </div>
      <button
        type="button"
        onClick={() => onChange(randomizeAvatar(config))}
        className={`${RANDOM_BUTTON_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <span
          aria-hidden
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
          style={getIconMaskStyle(diceIcon)}
        />
        {t`Losuj`}
      </button>
    </div>
  );
};
