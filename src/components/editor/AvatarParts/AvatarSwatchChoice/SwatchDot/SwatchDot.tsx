import { RadioGroupItem } from "@gi-org-pl/athena";
import type { CSSProperties } from "react";

import {
  CHOSEN_SWATCH_CLASS_NAME,
  DEFAULT_SWATCH_DOT_CLASS_NAME,
  OTHER_SWATCH_CLASS_NAME,
  SWATCH_CLASS_NAME,
  SWATCH_DOT_CLASS_NAME,
} from "../../AvatarParts.constants";
import type { SwatchDotProps } from "./SwatchDot.types";

// One option of a colour: a dot of it in a ring drawn round the chosen one,
// or an empty dashed dot for no colour of its own. The dot is the label of
// its radio, which is hidden and named by the option.
export const SwatchDot = ({ swatch, name, base, isChosen }: SwatchDotProps) => (
  <label
    title={name}
    className={`${SWATCH_CLASS_NAME} ${isChosen ? CHOSEN_SWATCH_CLASS_NAME : OTHER_SWATCH_CLASS_NAME}`}
  >
    <RadioGroupItem value={swatch} aria-label={name} className="sr-only" />
    <span
      aria-hidden
      className={base ? SWATCH_DOT_CLASS_NAME : DEFAULT_SWATCH_DOT_CLASS_NAME}
      style={base ? ({ "--swatch": base } as CSSProperties) : undefined}
    />
  </label>
);
