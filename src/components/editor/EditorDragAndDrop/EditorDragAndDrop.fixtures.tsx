import { useState } from "react";

import { EditorSortableList } from "@/components/editor/EditorSortableList/EditorSortableList";
import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";
import { OrientationSlot } from "@/components/shared/OrientationSlot/OrientationSlot";
import type { EditorDropAction } from "@/types/editor-dnd";
import { useDragSource } from "@/utils/editor-dnd/useDragSource";
import { useDropTarget } from "@/utils/editor-dnd/useDropTarget";

import { EditorDragAndDrop } from "./EditorDragAndDrop";

export const ORIENTATIONS = [
  { id: "a", name: "Rowerzysta", color: "#2a9d8f" },
  { id: "b", name: "Kierowca", color: "#5C6BC0" },
];

const nameOf = (id: string) =>
  ORIENTATIONS.find((orientation) => orientation.id === id)?.name ?? id;

const PoolPill = ({ id, draggedId }: { id: string; draggedId?: string }) => {
  const source = useDragSource(id, nameOf(id));
  const orientation = ORIENTATIONS.find((each) => each.id === id);

  return orientation ? (
    <div ref={source.setNodeRef}>
      <OrientationPill
        orientation={orientation}
        variant={source.isDragging || draggedId === id ? "trace" : "pool"}
        handleProps={source.handleProps}
      />
    </div>
  ) : null;
};

const Slot = ({
  targetId,
  name,
  ids,
  onAdd,
}: {
  targetId: string;
  name: string;
  ids: string[];
  onAdd: () => void;
}) => {
  const target = useDropTarget(targetId, name, ids);

  return (
    <div ref={target.setNodeRef} className="flex flex-col gap-1">
      <span className="text-sm font-bold text-gi-primary">{name}</span>
      <OrientationSlot
        orientations={ids.map(
          (id) =>
            ORIENTATIONS.find((orientation) => orientation.id === id) ?? {
              id,
              name: id,
            },
        )}
        isDropTarget={target.isOver}
        targetName={name}
        onAdd={onAdd}
        onRemove={() => undefined}
      />
    </div>
  );
};

// The pool beside two answers, as Pytania draws them: drag a pill onto an
// answer, or press an answer's plus. An answer that holds the pill already
// takes nothing. Fixture data in the source language.
export const PoolAndAnswers = ({
  onDrop,
  onAdd,
  initialPlaced = { agree: [], disagree: [] },
}: {
  onDrop?: (action: EditorDropAction) => void;
  onAdd?: (targetId: string) => void;
  initialPlaced?: Record<string, string[]>;
}) => {
  const [placed, setPlaced] = useState<Record<string, string[]>>(initialPlaced);

  return (
    <EditorDragAndDrop
      onDrop={(action) => {
        onDrop?.(action);
        if (action.type === "place") {
          setPlaced((current) => ({
            ...current,
            [action.targetId]: [
              ...(current[action.targetId] ?? []),
              action.orientationId,
            ],
          }));
        }
      }}
      renderOverlay={(dragged) =>
        dragged.kind === "orientation" ? (
          <OrientationPill
            orientation={
              ORIENTATIONS.find(
                (each) => each.id === dragged.orientationId,
              ) ?? { name: dragged.label }
            }
            variant="dragged"
          />
        ) : null
      }
    >
      <div className="flex flex-wrap gap-8">
        <div className="flex flex-col gap-2">
          {ORIENTATIONS.map(({ id }) => (
            <PoolPill key={id} id={id} />
          ))}
        </div>
        <div className="flex w-90 flex-col gap-4">
          <Slot
            targetId="agree"
            name="Zgadzam się"
            ids={placed.agree ?? []}
            onAdd={() => onAdd?.("agree")}
          />
          <Slot
            targetId="disagree"
            name="Nie zgadzam się"
            ids={placed.disagree ?? []}
            onAdd={() => onAdd?.("disagree")}
          />
        </div>
      </div>
    </EditorDragAndDrop>
  );
};

// Three questions in order, the second one open with a list of answers in it,
// each of them holding a slot, as deep as the editor nests its targets.
export const OpenQuestion = ({
  onDrop,
}: {
  onDrop: (action: EditorDropAction) => void;
}) => (
  <EditorDragAndDrop onDrop={onDrop}>
    <EditorSortableList
      listId="questions"
      ids={["q1", "q2", "q3"]}
      getLabel={(id) => id}
      onReorder={() => undefined}
      renderItem={(id, item) => (
        <div ref={item.setNodeRef} data-testid={id}>
          <button type="button" {...item.handleProps} />
          {id === "q2" && (
            <EditorSortableList
              listId="answers:q2"
              ids={["a1", "a2"]}
              getLabel={(answerId) => answerId}
              onReorder={() => undefined}
              renderItem={(answerId, answer) => (
                <div ref={answer.setNodeRef} data-testid={answerId}>
                  <button type="button" {...answer.handleProps} />
                  <Slot
                    targetId={answerId}
                    name={answerId}
                    ids={[]}
                    onAdd={() => undefined}
                  />
                </div>
              )}
            />
          )}
        </div>
      )}
    />
  </EditorDragAndDrop>
);
