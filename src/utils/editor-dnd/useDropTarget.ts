import { useDroppable } from "@dnd-kit/core";

// Makes a slot a place to drop an orientation on. `isOver` is true while an
// orientation is above it, for the slot's drop state.
export const useDropTarget = (targetId: string, label: string) => {
  const { setNodeRef, isOver, active } = useDroppable({
    id: `slot:${targetId}`,
    data: { kind: "slot", targetId, label },
  });

  return {
    setNodeRef,
    isOver:
      isOver &&
      (active?.data.current as { kind?: string } | undefined)?.kind ===
        "orientation",
  };
};
