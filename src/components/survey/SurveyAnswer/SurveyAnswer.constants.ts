import Checkmark from "../../../assets/icons/checkmark.svg";
import CheckmarkStrong from "../../../assets/icons/checkmark-strong.svg";
import CircleChecked from "../../../assets/icons/circle-checked.svg";
import CircleEmpty from "../../../assets/icons/circle-empty.svg";
import Dash from "../../../assets/icons/dash.svg";
import X from "../../../assets/icons/x.svg";
import XStrong from "../../../assets/icons/x-strong.svg";

export const CLICK_ANIMATION_MS = 300;

// How the icon and the title fade into the disabled look and back: over the
// same 300 ms as the press acknowledgement, and at once under reduced motion.
// The fade covers the opacity of both and the grey of the icon (a filter).
export const DISABLED_FADE_CLASS_NAME =
  "transition-[opacity,filter] duration-300 ease-in-out motion-reduce:transition-none";

export const ANSWER_TYPE_CONFIG = {
  "strongly-agree": {
    bgClass: "bg-background",
    textClass: "text-gi-dark-gray",
    rippleColor: "color-mix(in srgb, var(--color-gi-green) 25%, transparent)",
    iconName: CheckmarkStrong,
  },
  agree: {
    bgClass: "bg-background",
    textClass: "text-gi-dark-gray",
    rippleColor: "color-mix(in srgb, var(--color-gi-green) 10%, transparent)",
    iconName: Checkmark,
  },
  disagree: {
    bgClass: "bg-background",
    textClass: "text-gi-dark-gray",
    rippleColor: "color-mix(in srgb, var(--color-gi-red) 10%, transparent)",
    iconName: X,
  },
  "strongly-disagree": {
    bgClass: "bg-background",
    textClass: "text-gi-dark-gray",
    rippleColor: "color-mix(in srgb, var(--color-gi-red) 25%, transparent)",
    iconName: XStrong,
  },
  custom: {
    bgClass: "bg-background",
    textClass: "text-gi-dark-gray",
    rippleColor: "color-mix(in srgb, var(--color-gi-gray) 20%, transparent)",
    iconName: Dash,
  },
  "custom-selectable-unselected": {
    bgClass: "bg-background",
    textClass: "text-gi-dark-gray",
    rippleColor: "",
    iconName: CircleEmpty,
  },
  "custom-selectable-selected": {
    bgClass: "bg-background",
    textClass: "text-gi-dark-gray",
    rippleColor: "",
    iconName: CircleChecked,
  },
} as const;
