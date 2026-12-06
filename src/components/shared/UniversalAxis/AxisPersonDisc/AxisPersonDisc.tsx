import type { CSSProperties } from "react";

import personGlyph from "@/assets/icons/person-glyph.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { MOVE_CLASS_NAME } from "@/constants/motion";
import { getSafeColor } from "@/utils/color/getSafeColor";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AxisPersonDiscProps } from "./AxisPersonDisc.types";

// A person - a friend - on a bar: the 22 px disc of a comparison with the
// person glyph on their tint, as the compass and the summary draw them, so
// each friend is told apart by the same colour everywhere. It is decoration:
// the bar's description names everyone.
export const AxisPersonDisc = ({
  color,
  testId,
  style,
}: AxisPersonDiscProps) => {
  const tint = getSafeColor(color);

  return (
    <div
      data-testid={testId}
      className={`absolute top-[5px] left-[clamp(0px,calc(var(--axis-position)-11px),calc(100%-22px))] flex size-[22px] items-center justify-center rounded-full border border-gi-primary text-gi-primary ${MOVE_CLASS_NAME} ${tint ? "bg-(--axis-color)" : "bg-gi-dark-gray"}`}
      style={
        { ...style, ...(tint ? { "--axis-color": tint } : {}) } as CSSProperties
      }
    >
      <span
        className={`${ICON_MASK_CLASS_NAME} size-2.5 mask-contain forced-colors:bg-[color:CanvasText]`}
        style={getIconMaskStyle(personGlyph)}
      />
    </div>
  );
};
