import { RadioGroup } from "@gi-org-pl/athena";

import { STYLE_TILES_CLASS_NAME } from "./AvatarStyleSelect.constants";
import type { AvatarStyleSelectProps } from "./AvatarStyleSelect.types";
import { AvatarStyleTile } from "./AvatarStyleTile/AvatarStyleTile";

// How an orientation is drawn, chosen by looking: one tile per choice with
// this orientation drawn in it as that choice would draw it. It is Athena's
// radio group - arrows move between the tiles - with each radio hidden
// inside its tile, which is its label.
export const AvatarStyleSelect = ({
  labelledBy,
  choices,
  value,
  color,
  onChange,
}: AvatarStyleSelectProps) => (
  <RadioGroup
    orientation="horizontal"
    aria-labelledby={labelledBy}
    value={value}
    onValueChange={onChange}
    className={STYLE_TILES_CLASS_NAME}
  >
    {choices.map((choice) => (
      <AvatarStyleTile
        key={choice.value}
        value={choice.value}
        label={choice.label}
        look={choice.look}
        color={color}
        isChosen={choice.value === value}
      />
    ))}
  </RadioGroup>
);
