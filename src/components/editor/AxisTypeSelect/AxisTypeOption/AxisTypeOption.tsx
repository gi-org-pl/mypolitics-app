import { AXIS_KIND_ICONS } from "@/constants/axis-kind-icons";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { AxisTypeOptionProps } from "./AxisTypeOption.types";

// One kind in the select: its icon, its name for screen readers, and the
// same name as a tooltip under the segment while it is hovered or has the
// keyboard focus. The tooltip is for the eye only; the name is read once.
export const AxisTypeOption = ({ name, icon }: AxisTypeOptionProps) => (
  <>
    <span
      aria-hidden
      className={`${ICON_MASK_CLASS_NAME} size-5 mask-contain`}
      style={getIconMaskStyle(AXIS_KIND_ICONS[icon] ?? "")}
    />
    <span className="sr-only">{name}</span>
    <span
      aria-hidden
      className="pointer-events-none absolute top-full left-1/2 z-10 mt-2 hidden -translate-x-1/2 rounded-lg bg-gi-dark-primary px-2 py-1 text-xs leading-4 font-bold whitespace-nowrap text-white group-hover:block group-has-focus-visible:block"
    >
      {name}
    </span>
  </>
);
