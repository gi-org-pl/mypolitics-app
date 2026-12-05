import { DndContext, DragOverlay } from "@dnd-kit/core";
import { useState } from "react";

import type { EditorDragData } from "@/types/editor-dnd";
import { detectEditorCollision } from "@/utils/editor-dnd/detectEditorCollision";
import { toDropAction } from "@/utils/editor-dnd/toDropAction";

import type { EditorDragAndDropProps } from "./EditorDragAndDrop.types";
import { useDragAnnouncements } from "./utils/useDragAnnouncements";
import { useEditorSensors } from "./utils/useEditorSensors";

// One drag-and-drop layer for the whole editor: orientations from the pool
// onto slots, and questions, answers, axes and modules into order. It works
// with a mouse, a finger and the keyboard, and tells a screen reader what is
// happening. Every drag has a click path too: the slot's plus opens the
// picker, and a list item can be moved up and down without dragging.
export const EditorDragAndDrop = ({
  children,
  onDrop,
  renderOverlay,
}: EditorDragAndDropProps) => {
  const sensors = useEditorSensors();
  const accessibility = useDragAnnouncements();
  const [dragged, setDragged] = useState<EditorDragData>();

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={detectEditorCollision}
      accessibility={accessibility}
      onDragStart={({ active }) =>
        setDragged(active.data.current as EditorDragData | undefined)
      }
      onDragCancel={() => setDragged(undefined)}
      onDragEnd={(event) => {
        setDragged(undefined);
        const action = toDropAction(event);

        if (action) onDrop(action);
      }}
    >
      {children}
      <DragOverlay dropAnimation={null}>
        {dragged && renderOverlay?.(dragged)}
      </DragOverlay>
    </DndContext>
  );
};
