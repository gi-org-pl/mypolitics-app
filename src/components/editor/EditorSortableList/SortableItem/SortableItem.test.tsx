import { DndContext } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SortableItem } from "./SortableItem";

describe("<SortableItem />", () => {
  describe("given an item of a list", () => {
    it("hands its children a named grip, a ref, a position and its drag state", () => {
      const children = vi.fn(() => null);

      renderWithI18n(
        <DndContext>
          <SortableContext items={["q1"]}>
            <SortableItem id="q1" listId="questions" label="Pytanie 1">
              {children}
            </SortableItem>
          </SortableContext>
        </DndContext>,
      );

      expect(children).toHaveBeenCalledWith(
        expect.objectContaining({
          isDragging: false,
          setNodeRef: expect.any(Function),
          style: expect.objectContaining({ transform: undefined }),
          handleProps: expect.objectContaining({
            "aria-label": "Przeciągnij: Pytanie 1",
            "aria-roledescription": "sortable",
            ref: expect.any(Function),
          }),
        }),
      );
    });
  });
});
