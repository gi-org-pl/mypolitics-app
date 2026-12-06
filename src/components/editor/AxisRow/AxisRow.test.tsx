import { fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorDragAndDrop } from "../EditorDragAndDrop/EditorDragAndDrop";
import { AxisRow } from "./AxisRow";
import {
  AXIS_CATEGORIES,
  AXIS_ORIENTATION_GROUPS,
  COMPASS_Y_AXIS,
  REGULAR_AXIS,
} from "./AxisRow.fixtures";

const setup = (props: Partial<Parameters<typeof AxisRow>[0]> = {}) => {
  const handlers = {
    onRename: vi.fn(),
    onCategoryChange: vi.fn(),
    onKindChange: vi.fn(),
    onSideChange: vi.fn(),
    onDelete: vi.fn(),
  };

  renderWithI18n(
    <EditorDragAndDrop onDrop={vi.fn()}>
      <AxisRow
        axis={REGULAR_AXIS}
        categories={AXIS_CATEGORIES}
        orientationGroups={AXIS_ORIENTATION_GROUPS}
        {...handlers}
        {...props}
      />
    </EditorDragAndDrop>,
  );

  return handlers;
};

const pressAsPhone = (matches: boolean) => {
  window.matchMedia = vi.fn(() => ({
    matches,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })) as never;
};

describe("<AxisRow />", () => {
  const { matchMedia } = window;

  afterEach(() => {
    window.matchMedia = matchMedia;
  });

  describe("given a regular axis", () => {
    it("is a group named after the axis, marked for the jumps of Do uzupełnienia", () => {
      setup();

      const row = screen.getByRole("group", { name: "Oś: Kto decyduje?" });

      expect(row.getAttribute(EDITOR_ENTITY_ATTRIBUTE)).toBe("power");
      expect(screen.getByTestId("axis-track")).toBeTruthy();
      expect(screen.getAllByTestId("orientation-pill")).toHaveLength(2);
    });

    it("passes on a removed orientation as the end's new list", () => {
      const { onSideChange } = setup();

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń: Głos mieszkańców" }),
      );

      expect(onSideChange).toHaveBeenCalledWith("end", []);
    });

    it("passes on another type at once", () => {
      const { onKindChange } = setup();

      fireEvent.click(
        screen.getByRole("radio", { name: "Pozioma w kompasie" }),
      );

      expect(onKindChange).toHaveBeenCalledWith("compass_x");
    });
  });

  describe("given an axis without a title", () => {
    it("is named Nowa oś", () => {
      setup({ axis: { ...REGULAR_AXIS, name: "" } });

      expect(screen.getByRole("group", { name: "Oś: Nowa oś" })).toBeTruthy();
    });
  });

  describe("given the list's controls", () => {
    it("puts the grip in the head and dims the row while it is dragged", () => {
      setup({
        controls: {
          setNodeRef: vi.fn(),
          style: {},
          handleProps: {
            "aria-label": "Przeciągnij: Kto decyduje?",
            ref: vi.fn(),
          },
          isDragging: true,
        },
      });

      expect(
        screen.getByRole("button", { name: "Przeciągnij: Kto decyduje?" }),
      ).toBeTruthy();
      expect(
        screen.getByRole("group", { name: "Oś: Kto decyduje?" }).className,
      ).toContain("opacity-40");
    });
  });

  describe("when a compass axis with two orientations at an end is made regular", () => {
    it("asks which orientation each end keeps, then changes the type with them", () => {
      const { onKindChange } = setup({ axis: COMPASS_Y_AXIS });

      fireEvent.click(screen.getByRole("radio", { name: "Zwykła oś" }));

      expect(onKindChange).not.toHaveBeenCalled();
      expect(screen.getByText("Którą orientację zostawić?")).toBeTruthy();

      fireEvent.click(screen.getByRole("radio", { name: "Rowerzysta" }));
      fireEvent.click(screen.getByRole("button", { name: "Zmień typ" }));

      expect(onKindChange).toHaveBeenCalledWith("regular", {
        start: "cyclist",
        end: "drivers",
      });
    });
  });

  describe("when the trash is pressed", () => {
    it("names the modules that show the axis, and deletes it once the slider is at its end", () => {
      const { onDelete } = setup({ usedBy: ["Kompas"] });

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń oś: Kto decyduje?" }),
      );

      expect(screen.getByText("Usunąć oś „Kto decyduje?”?")).toBeTruthy();
      expect(
        screen.getByText(
          "Jest użyta w module Kompas. Zniknie z niego. Orientacje z końców osi zostaną.",
        ),
      ).toBeTruthy();

      fireEvent.keyDown(screen.getByRole("slider"), { key: "End" });

      expect(onDelete).toHaveBeenCalledTimes(1);
    });

    it("asks about an axis without a title in its own words", () => {
      setup({ axis: { ...REGULAR_AXIS, name: "" } });

      fireEvent.click(screen.getByRole("button", { name: "Usuń oś: Nowa oś" }));

      expect(screen.getByText("Usunąć oś bez nazwy?")).toBeTruthy();
    });
  });

  describe("on a phone", () => {
    it("shows round ends that open the picker as a sheet", () => {
      pressAsPhone(true);
      setup();

      fireEvent.click(
        screen.getByRole("button", {
          name: "Zmień orientację: Silny prezydent",
        }),
      );

      expect(screen.queryAllByTestId("orientation-pill")).toHaveLength(0);
      expect(screen.getByTestId("orientation-picker-backdrop")).toBeTruthy();
    });
  });
});
