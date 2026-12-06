import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";
import { useDragSource } from "@/utils/editor-dnd/useDragSource";

import type { PoolPillProps } from "./PoolPill.types";

// An orientation of the pool that is dragged onto answers and axis ends: the
// whole pill is the handle of the editor's drag layer, and it stays in the
// pool as a trace while it is dragged.
export const PoolPill = ({ orientation, isTrace }: PoolPillProps) => {
  const source = useDragSource(orientation.id, orientation.name ?? "");

  return (
    <div ref={source.setNodeRef} className="max-w-full">
      <OrientationPill
        orientation={orientation}
        variant={isTrace || source.isDragging ? "trace" : "pool"}
        handleProps={source.handleProps}
      />
    </div>
  );
};
