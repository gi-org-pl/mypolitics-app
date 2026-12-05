import { DndContext } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SortableItem } from "./SortableItem";
import { animateEveryMove } from "./utils/animateEveryMove";

const sortable = vi.hoisted(() => ({ args: [] as unknown[] }));

// The real hook, with the arguments it was given kept for the test.
vi.mock("@dnd-kit/sortable", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@dnd-kit/sortable")>();

  return {
    ...actual,
    useSortable: (args: Parameters<typeof actual.useSortable>[0]) => {
      sortable.args.push(args);
      return actual.useSortable(args);
    },
  };
});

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

  describe("given a list that may move", () => {
    it("slides its items in 300 ms ease-in-out after every move, and not at all under reduced motion", () => {
      const matchMedia = window.matchMedia;
      const render = (reduce: boolean) => {
        window.matchMedia = vi.fn(() => ({ matches: reduce })) as never;
        renderWithI18n(
          <DndContext>
            <SortableContext items={["q1"]}>
              <SortableItem id="q1" listId="questions" label="Pytanie 1">
                {() => null}
              </SortableItem>
            </SortableContext>
          </DndContext>,
        );
      };

      render(false);
      expect(sortable.args.at(-1)).toMatchObject({
        transition: { duration: 300, easing: "ease-in-out" },
        animateLayoutChanges: animateEveryMove,
      });

      render(true);
      expect(sortable.args.at(-1)).toMatchObject({ transition: null });
      window.matchMedia = matchMedia;
    });
  });
});
