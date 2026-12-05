import { useDraggable } from "@dnd-kit/core";

// Makes an orientation of the pool draggable. The listeners go on its grip
// (`handleProps`), so the rest of the pill stays a plain control.
export const useDragSource = (orientationId: string, label: string) => {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, isDragging } =
    useDraggable({
      id: `orientation:${orientationId}`,
      data: { kind: "orientation", orientationId, label },
    });

  return {
    setNodeRef,
    isDragging,
    handleProps: { ...attributes, ...listeners, ref: setActivatorNodeRef },
  };
};
