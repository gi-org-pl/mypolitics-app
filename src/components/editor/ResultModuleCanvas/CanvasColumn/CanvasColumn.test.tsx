import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { EditorSortableListProps } from "@/components/editor/EditorSortableList/EditorSortableList.types";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CANVAS_SURVEY } from "../ResultModuleCanvas.fixtures";
import type { CanvasEntry } from "../ResultModuleCanvas.types";
import { CanvasColumn } from "./CanvasColumn";

// The sortable list with its click path drawn as buttons, so that a move
// can be made without a drag.
vi.mock("@/components/editor/EditorSortableList/EditorSortableList", () => ({
  EditorSortableList: ({
    listId,
    ids,
    getLabel,
    onReorder,
    renderItem,
  }: EditorSortableListProps) => (
    <div data-testid={listId}>
      {ids.map((id) => (
        <div key={id}>
          {renderItem(id, {
            setNodeRef: () => {},
            style: {},
            handleProps: { ref: () => {} },
            isDragging: false,
          })}
          <button type="button" onClick={() => onReorder([...ids].reverse())}>
            {`odwróć ${getLabel(id)}`}
          </button>
        </div>
      ))}
      <span>{getLabel("unknown")}</span>
    </div>
  ),
}));

const entry = (
  index: number,
  name: string,
  hasTitleField = false,
): CanvasEntry => ({
  module: CANVAS_SURVEY.resultModules[index],
  description: {
    typeName: name,
    name,
    hasTitleField,
    notice: "Brakuje: wybierz orientacje",
    emptyText: "Brak orientacji",
  },
  hasIssue: false,
});

describe("<CanvasColumn />", () => {
  const items = [entry(1, "Pierwszy", true), entry(2, "Drugi")];
  const orderedIds = [
    "header",
    items[0].module.id,
    "other",
    items[1].module.id,
  ];

  const renderColumn = () => {
    const handlers = {
      onSelect: vi.fn(),
      onReorder: vi.fn(),
      onTitleChange: vi.fn(),
    };

    renderWithI18n(
      <CanvasColumn
        column="start"
        items={items}
        orderedIds={orderedIds}
        {...handlers}
      />,
    );

    return handlers;
  };

  describe("given its modules", () => {
    it("lists them by name in one sortable list of the column", () => {
      renderColumn();

      expect(screen.getByTestId("modules:start")).toBeTruthy();
      expect(screen.getByText("odwróć Pierwszy")).toBeTruthy();
      expect(screen.getByText("unknown")).toBeTruthy();
    });
  });

  describe("when its modules are reordered", () => {
    it("gives every module's order, the others keeping their places", () => {
      const { onReorder } = renderColumn();

      fireEvent.click(screen.getByText("odwróć Pierwszy"));

      expect(onReorder).toHaveBeenCalledWith([
        "header",
        items[1].module.id,
        "other",
        items[0].module.id,
      ]);
    });
  });

  describe("when a module's gear is pressed or its title typed", () => {
    it("names that module", () => {
      const { onSelect, onTitleChange } = renderColumn();
      const title = screen.getByRole("textbox", { name: "Tytuł modułu" });

      fireEvent.click(
        screen.getByRole("button", { name: "Ustawienia modułu: Drugi" }),
      );
      fireEvent.focus(title);
      fireEvent.change(title, { target: { value: "Komitety" } });
      fireEvent.blur(title);

      expect(onSelect).toHaveBeenCalledWith(items[1].module.id);
      expect(onTitleChange).toHaveBeenCalledWith(
        items[0].module.id,
        "Komitety",
      );
    });
  });
});
