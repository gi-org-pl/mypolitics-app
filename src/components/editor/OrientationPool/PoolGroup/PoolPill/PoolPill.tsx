import type { HTMLAttributes, KeyboardEvent } from "react";

import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";
import { useDragSource } from "@/utils/editor-dnd/useDragSource";

import type { PoolPillProps } from "./PoolPill.types";

// An orientation of the pool that is dragged onto answers and axis ends: the
// whole pill is the handle of the editor's drag layer, and it stays in the
// pool as a trace while it is dragged. A click - a press that does not move
// it - opens the orientation, and so does Enter; Space picks it up to drag.
export const PoolPill = ({ orientation, isTrace, onOpen }: PoolPillProps) => {
  const source = useDragSource(orientation.id, orientation.name ?? "");
  const handleProps = onOpen
    ? {
        ...source.handleProps,
        onClick: onOpen,
        onKeyDown: (event: KeyboardEvent<HTMLSpanElement>) => {
          if (event.key === "Enter") {
            event.preventDefault();
            onOpen();
            return;
          }
          (source.handleProps as HTMLAttributes<HTMLSpanElement>).onKeyDown?.(
            event,
          );
        },
      }
    : source.handleProps;

  return (
    <div ref={source.setNodeRef} className="max-w-full">
      <OrientationPill
        orientation={orientation}
        variant={isTrace || source.isDragging ? "trace" : "pool"}
        handleProps={handleProps}
      />
    </div>
  );
};
