import type { ReactNode } from "react";

import type { EditorDragData, EditorDropAction } from "@/types/editor-dnd";

export interface EditorDragAndDropProps {
  children: ReactNode;
  onDrop: (action: EditorDropAction) => void; // a finished drag that asks for something
  renderOverlay?: (dragged: EditorDragData) => ReactNode; // what follows the pointer: the dragged pill
}
