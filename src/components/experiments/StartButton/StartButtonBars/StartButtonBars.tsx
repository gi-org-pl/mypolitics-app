import type { StartButtonMotionProps } from "../StartButton.types";
import { StartButtonPlayIcon } from "../StartButtonPlayIcon/StartButtonPlayIcon";
import {
  BAR_CLASS_NAMES,
  BAR_COLOR_CLASS_NAMES,
  BARS_CLASS_NAME,
  GROUP_CLASS_NAMES,
} from "./StartButtonBars.constants";

// The "bars" concept: while the button is pointed at or focused, the three
// bars of the myPolitics sign grow out of the play triangle, in the colours
// of the colour logomark; pressed, they slide back into it and the triangle
// moves on. Still, it is the plain triangle.
export const StartButtonBars = ({
  shape,
  surface,
  isStill,
}: StartButtonMotionProps) => {
  if (isStill) return <StartButtonPlayIcon />;

  const colorClassNames = BAR_COLOR_CLASS_NAMES[surface];

  return (
    <span
      aria-hidden="true"
      data-concept="bars"
      className={GROUP_CLASS_NAMES[shape]}
    >
      <span className={BARS_CLASS_NAME}>
        {BAR_CLASS_NAMES.map((className, index) => (
          <span
            key={className}
            className={`${className} ${colorClassNames[index]}`}
          />
        ))}
      </span>
      <StartButtonPlayIcon className="absolute inset-0" />
    </span>
  );
};
