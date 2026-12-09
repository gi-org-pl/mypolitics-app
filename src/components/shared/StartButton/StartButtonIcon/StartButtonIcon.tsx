import { StartButtonContinueIcon } from "./StartButtonContinueIcon/StartButtonContinueIcon";
import {
  BAR_CLASS_NAMES,
  BAR_COLOR_CLASS_NAMES,
  BARS_CLASS_NAMES,
  MOVE_CLASS_NAMES,
  TRIANGLE_SIZE_CLASS_NAMES,
} from "./StartButtonIcon.constants";
import type { StartButtonIconProps } from "./StartButtonIcon.types";
import { StartButtonPlayIcon } from "./StartButtonPlayIcon/StartButtonPlayIcon";

// The play triangle - or, for a quiz already begun, the continue icon in its
// place - with the three bars of the myPolitics sign hidden behind
// it, in the colours of the colour logomark that stand out on the button.
// Still, it is the plain triangle, a pixel right of the middle, where it
// looks centred.
export const StartButtonIcon = ({
  placement,
  tone,
  isStill,
  isContinue = false,
}: StartButtonIconProps) => {
  const Icon = isContinue ? StartButtonContinueIcon : StartButtonPlayIcon;
  const sizeClassName = TRIANGLE_SIZE_CLASS_NAMES[placement];

  if (isStill) {
    return <Icon className={`ml-0.5 ${sizeClassName}`} />;
  }

  const colorClassNames = BAR_COLOR_CLASS_NAMES[tone];

  return (
    <span
      aria-hidden="true"
      data-start-bars=""
      className={`${MOVE_CLASS_NAMES[placement]} ${sizeClassName}`}
    >
      <span className={BARS_CLASS_NAMES[placement]}>
        {BAR_CLASS_NAMES.map((className, index) => (
          <span
            key={className}
            className={`${className} ${colorClassNames[index]}`}
          />
        ))}
      </span>
      <Icon className={`absolute inset-0 ${sizeClassName}`} />
    </span>
  );
};
