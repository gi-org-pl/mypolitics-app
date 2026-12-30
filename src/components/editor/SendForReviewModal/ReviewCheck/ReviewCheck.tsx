import checkmarkIcon from "@/assets/icons/checkmark.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { ReviewCheckProps } from "./ReviewCheck.types";

// One thing the review checks, after a green tick.
export const ReviewCheck = ({ text }: ReviewCheckProps) => (
  <li className="flex items-baseline gap-2">
    <span
      aria-hidden
      className={`${ICON_MASK_CLASS_NAME} size-2.5 shrink-0 mask-contain text-gi-green`}
      style={getIconMaskStyle(checkmarkIcon)}
    />
    {text}
  </li>
);
