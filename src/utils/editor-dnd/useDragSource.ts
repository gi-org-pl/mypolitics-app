import { useDraggable } from "@dnd-kit/core";
import { useLingui } from "@lingui/react/macro";

// Makes an orientation of the pool draggable. The listeners go on the whole
// pill (`handleProps`), which then takes the focus as one control named for
// a screen reader: "Przeciągnij: Rowerzysta".
export const useDragSource = (orientationId: string, label: string) => {
  const { t } = useLingui();
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, isDragging } =
    useDraggable({
      id: `orientation:${orientationId}`,
      data: { kind: "orientation", orientationId, label },
    });

  return {
    setNodeRef,
    isDragging,
    handleProps: {
      ...attributes,
      ...listeners,
      "aria-label": t`Przeciągnij: ${label}`,
      ref: setActivatorNodeRef,
    },
  };
};
