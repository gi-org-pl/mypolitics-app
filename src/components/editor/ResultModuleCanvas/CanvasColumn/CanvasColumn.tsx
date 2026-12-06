import { EditorSortableList } from "@/components/editor/EditorSortableList/EditorSortableList";
import { CanvasModule } from "../CanvasModule/CanvasModule";
import type { CanvasColumnProps } from "./CanvasColumn.types";
import { mergeColumnOrder } from "./utils/mergeColumnOrder";

// One column of the canvas: its modules in their order, each moved within
// the column by its grip. A move gives the order of every module of the
// result, the other column's keeping their places.
export const CanvasColumn = ({
  column,
  items,
  orderedIds,
  selectedModuleId,
  onSelect,
  onReorder,
  onTitleChange,
}: CanvasColumnProps) => (
  <div className="flex min-w-0 flex-col gap-4">
    <EditorSortableList
      listId={`modules:${column}`}
      ids={items.map(({ module }) => module.id)}
      getLabel={(id) =>
        items.find(({ module }) => module.id === id)?.description.name ?? id
      }
      onReorder={(ids) => onReorder(mergeColumnOrder(orderedIds, ids))}
      renderItem={(id, controls) => {
        const item = items.find(({ module }) => module.id === id);

        return (
          item && (
            <CanvasModule
              item={item}
              isSelected={selectedModuleId === id}
              controls={controls}
              onSelect={() => onSelect(id)}
              onTitleChange={(title) => onTitleChange(id, title)}
            />
          )
        );
      }}
    />
  </div>
);
