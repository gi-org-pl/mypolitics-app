// What is dragged in the editor: an orientation from the pool, or an item of
// a list being put in order. `label` is how a screen reader names it.
export type EditorDragData =
  | { kind: "orientation"; orientationId: string; label: string }
  | { kind: "item"; listId: string; itemId: string; label: string };

// Where an orientation can be dropped: a slot - an answer, an axis end, a
// module. `targetId` is the caller's own name for it.
export interface EditorDropData {
  kind: "slot";
  targetId: string;
  label: string;
}

// What a finished drag asks of the editor.
export type EditorDropAction =
  | { type: "place"; orientationId: string; targetId: string }
  | { type: "reorder"; listId: string; activeId: string; overId: string };
