import checkmarkIcon from "@/assets/icons/checkmark.svg";
import checkmarkStrongIcon from "@/assets/icons/checkmark-strong.svg";
import xIcon from "@/assets/icons/x.svg";
import xStrongIcon from "@/assets/icons/x-strong.svg";
import type { SwipeDirection } from "@/types/survey-swipe";

export const SIGNS: Record<
  SwipeDirection,
  { className: string; icon: string }
> = {
  right: {
    className: "top-1/2 right-0 translate-x-1/2 -translate-y-1/2",
    icon: checkmarkIcon,
  },
  left: {
    className: "top-1/2 left-0 -translate-1/2",
    icon: xIcon,
  },
  up: {
    className: "top-0 left-1/2 -translate-1/2",
    icon: checkmarkStrongIcon,
  },
  down: {
    className: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
    icon: xStrongIcon,
  },
};
