import { RadioGroup } from "@gi-org-pl/athena";
import { useId } from "react";

import {
  SWATCH_NAME_CLASS_NAME,
  SWATCH_ROW_CLASS_NAME,
  SWATCHES_CLASS_NAME,
} from "../AvatarParts.constants";
import { withAvatarColor } from "../utils/withAvatarColor";
import type { AvatarSwatchChoiceProps } from "./AvatarSwatchChoice.types";
import { SwatchDot } from "./SwatchDot/SwatchDot";
import { useSwatchDots } from "./utils/useSwatchDots";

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
  const nameId = useId();
  const { name, chosen, dots } = useSwatchDots(slot, config);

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
