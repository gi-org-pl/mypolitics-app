import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

export interface SortableItemControls {
  setNodeRef: (element: HTMLElement | null) => void;
  style: CSSProperties; // where the item is while the list makes room
  handleProps: HTMLAttributes<HTMLElement> & {
    ref: (element: HTMLElement | null) => void;
  }; // for the item's grip
  isDragging: boolean;
  moveUp?: () => void; // the click path; none on the first item
  moveDown?: () => void; // none on the last item
}

export interface EditorSortableListProps {
  listId: string; // "questions", "answers:q1", "axes", "modules"; item ids need only be unique in their list
  ids: readonly string[];
  getLabel: (id: string) => string; // how a screen reader names an item
  onReorder: (ids: string[]) => void;
  renderItem: (id: string, controls: SortableItemControls) => ReactNode;
}
