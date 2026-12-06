import { OrientationSlot } from "@/components/shared/OrientationSlot/OrientationSlot";

import type { AxisEndStackProps } from "./AxisEndStack.types";

// What a compass axis has under the end of its track: the end's name, its
// further orientations one below the other and a round plus - once the end
// has its first orientation. While a pill is over the end, the stack is
// tinted and outlined, the name with it.
export const AxisEndStack = ({
  label,
  side,
  orientations,
  hasFirst,
  isDropTarget,
  isPhone,
  targetName,
  onAdd,
  onRemove,
}: AxisEndStackProps) => (
  <div
    data-testid="axis-end-stack"
    data-drop-target={isDropTarget || undefined}
    className={`-m-1.5 flex max-w-[calc(100%+0.75rem)] min-w-0 flex-col gap-2 rounded-2xl p-1.5 outline-2 -outline-offset-2 ${side === "end" ? "items-end" : "items-start"} ${isDropTarget ? "bg-gi-ash outline-gi-primary outline-dashed" : "outline-transparent"}`}
  >
    <span className="text-sm leading-4.5 font-bold text-gi-dark-gray">
      {label}
    </span>
    {hasFirst && (
      <OrientationSlot
        orientations={orientations}
        isStacked
        align={side}
        isCompact={isPhone}
        isDropTarget={isDropTarget}
        targetName={targetName}
        onAdd={onAdd}
        onRemove={onRemove}
      />
    )}
  </div>
);
