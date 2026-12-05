import { useState } from "react";

import gripIcon from "@/assets/icons/grip.svg";

import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import type { EditorDropAction } from "@/types/editor-dnd";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { EditorSortableList } from "./EditorSortableList";

export const QUESTIONS: Record<string, string> = {
  q1: "Centrum miasta powinno być zamknięte dla samochodów w weekendy.",
  q2: "Miasto powinno budować nowe parkingi zamiast ścieżek rowerowych.",
  q3: "Miasto może zaciągnąć kredyt na budowę nowej linii tramwajowej.",
};

// Questions in order, each with a grip and the "up" and "down" of its menu,
// as Pytania lists them. Fixture data in the source language.
export const SortableQuestions = ({
  onReorder,
}: {
  onReorder?: (ids: string[]) => void;
}) => {
  const [ids, setIds] = useState(Object.keys(QUESTIONS));
  const reorder = (next: string[]) => {
    setIds(next);
    onReorder?.(next);
  };
  const onDrop = (action: EditorDropAction) => {
    if (action.type !== "reorder") return;

    const next = ids.filter((id) => id !== action.activeId);
    next.splice(ids.indexOf(action.overId), 0, action.activeId);
    reorder(next);
  };

  return (
    <EditorDragAndDrop onDrop={onDrop}>
      <ol className="flex flex-col gap-2">
        <EditorSortableList
          listId="questions"
          ids={ids}
          getLabel={(id) => QUESTIONS[id]}
          onReorder={reorder}
          renderItem={(id, item) => (
            <li
              ref={item.setNodeRef}
              style={item.style}
              data-testid={`question-${id}`}
              className={`flex items-center gap-2 rounded-2xl border border-gi-light-gray-dark bg-white p-3 text-base leading-5 font-bold text-gi-primary ${item.isDragging ? "opacity-40" : ""}`}
            >
              <button
                type="button"
                aria-label={`Przeciągnij: ${QUESTIONS[id]}`}
                {...item.handleProps}
                className="flex size-8 cursor-grab items-center justify-center rounded-full text-gi-gray hover:bg-gi-ash"
              >
                <span
                  aria-hidden
                  className={`${ICON_MASK_CLASS_NAME} h-4 w-3 mask-contain`}
                  style={getIconMaskStyle(gripIcon)}
                />
              </button>
              <span className="flex-1">{QUESTIONS[id]}</span>
              {item.moveUp && (
                <button
                  type="button"
                  onClick={item.moveUp}
                  className="rounded-full px-2 hover:bg-gi-ash"
                >
                  Wyżej
                </button>
              )}
              {item.moveDown && (
                <button
                  type="button"
                  onClick={item.moveDown}
                  className="rounded-full px-2 hover:bg-gi-ash"
                >
                  Niżej
                </button>
              )}
            </li>
          )}
        />
      </ol>
    </EditorDragAndDrop>
  );
};
