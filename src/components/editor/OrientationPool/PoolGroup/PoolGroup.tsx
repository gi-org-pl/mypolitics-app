import { useId } from "react";

import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { FADE_IN_CLASS_NAME, TURN_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { PoolGroupProps } from "./PoolGroup.types";

// One kind in the pool: its icon, name and count, which collapse and open
// it, then its orientations as pills to drag - or, on a phone, to read. The
// group grows and shrinks to its pills, which fade in when it opens.
export const PoolGroup = ({
  group,
  isCollapsed,
  isDraggable = true,
  draggedId,
  getHandleProps,
  onToggle,
}: PoolGroupProps) => {
  const listId = useId();

  return (
    <div className="flex w-full flex-col">
      <button
        type="button"
        aria-expanded={!isCollapsed}
        aria-controls={listId}
        onClick={onToggle}
        className={`flex h-6 w-full items-center gap-2 rounded-sm text-sm leading-4.5 text-gi-primary ${FOCUS_CLASS_NAME}`}
      >
        {group.iconUrl && (
          <span
            aria-hidden
            className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain`}
            style={getIconMaskStyle(group.iconUrl)}
          />
        )}
        <span className="font-bold">{group.label}</span>
        <span className="text-gi-primary/50">{group.orientations.length}</span>
        <span
          aria-hidden
          className={`${ICON_MASK_CLASS_NAME} ml-auto size-3 mask-contain ${TURN_CLASS_NAME} ${isCollapsed ? "-rotate-90" : ""}`}
          style={getIconMaskStyle(chevronDownIcon)}
        />
      </button>
      <AnimatedHeight>
        {!isCollapsed && (
          <ul
            id={listId}
            aria-label={group.label}
            className={`flex flex-wrap gap-2 pt-2.5 ${FADE_IN_CLASS_NAME}`}
          >
            {group.orientations.map((orientation) => (
              <li key={orientation.id} className="max-w-full">
                <OrientationPill
                  orientation={orientation}
                  variant={
                    !isDraggable
                      ? "readOnly"
                      : orientation.id === draggedId
                        ? "trace"
                        : "pool"
                  }
                  handleProps={
                    isDraggable ? getHandleProps?.(orientation.id) : undefined
                  }
                />
              </li>
            ))}
          </ul>
        )}
      </AnimatedHeight>
    </div>
  );
};
