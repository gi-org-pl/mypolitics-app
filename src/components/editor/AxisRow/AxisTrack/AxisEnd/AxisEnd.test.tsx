import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AxisEnd } from "./AxisEnd";

const drop = vi.hoisted(() => ({
  isOver: false,
  isRefused: false,
  calls: [] as unknown[][],
}));

vi.mock("@/utils/editor-dnd/useDropTarget", () => ({
  useDropTarget: (...args: unknown[]) => {
    drop.calls.push(args);
    return {
      setNodeRef: vi.fn(),
      isOver: drop.isOver,
      isRefused: drop.isRefused,
    };
  },
}));

const president = { id: "a", name: "Silny prezydent" };
const residents = { id: "b", name: "Głos mieszkańców" };
const cyclist = { id: "c", name: "Rowerzysta" };

const GROUPS = [
  {
    id: "pole",
    label: "Bieguny",
    orientations: [president, residents, cyclist],
  },
];

const setup = (props: Partial<Parameters<typeof AxisEnd>[0]> = {}) => {
  const onChange = vi.fn();

  renderWithI18n(
    <AxisEnd
      axisId="power"
      side="end"
      label="Prawa strona"
      targetName="Kto decyduje? · Prawa strona"
      isSingle
      orientations={[residents]}
      otherIds={["a"]}
      groups={GROUPS}
      isPhone={false}
      onChange={onChange}
      {...props}
    />,
  );

  return onChange;
};

describe("<AxisEnd />", () => {
  beforeEach(() => {
    drop.isOver = false;
    drop.isRefused = false;
    drop.calls = [];
  });

  describe("given a regular end", () => {
    it("is a drop target that holds its orientation and refuses the one at the other end", () => {
      setup();

      expect(drop.calls[0]).toEqual([
        "axis:power:end",
        "Kto decyduje? · Prawa strona",
        ["b"],
        ["a"],
      ]);
      expect(screen.queryByTestId("axis-end-stack")).toBeNull();
    });

    it("removes its orientation with the pill's remove", () => {
      const onChange = setup();

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń: Głos mieszkańców" }),
      );

      expect(onChange).toHaveBeenCalledWith([]);
    });

    it("picks one orientation when empty, which closes the picker", () => {
      const onChange = setup({ orientations: [] });

      fireEvent.click(screen.getByRole("button", { name: /Dodaj orientację/ }));
      fireEvent.click(screen.getByRole("radio", { name: "Rowerzysta" }));

      expect(onChange).toHaveBeenCalledWith(["c"]);
      expect(screen.queryByTestId("orientation-picker")).toBeNull();
    });

    it("marks the slot while a pill is over it", () => {
      drop.isOver = true;
      setup({ orientations: [] });

      expect(
        screen.getByTestId("orientation-slot").getAttribute("data-drop-target"),
      ).toBe("true");
    });
  });

  describe("given a compass end with orientations", () => {
    it("shows the first on the track and stacks the rest under the end's name", () => {
      const onChange = setup({
        isSingle: false,
        orientations: [residents, cyclist],
        otherIds: [],
      });

      expect(screen.getByText("Prawa strona")).toBeTruthy();
      expect(screen.getAllByTestId("orientation-pill")).toHaveLength(2);

      fireEvent.click(screen.getByRole("button", { name: "Usuń: Rowerzysta" }));

      expect(onChange).toHaveBeenCalledWith(["b"]);
    });

    it("marks the stack, not the track, while a pill is over the end", () => {
      drop.isOver = true;
      setup({ isSingle: false, orientations: [residents], otherIds: [] });

      expect(
        screen.getByTestId("axis-end-stack").getAttribute("data-drop-target"),
      ).toBe("true");
      expect(
        screen
          .getAllByTestId("orientation-slot")[0]
          .getAttribute("data-drop-target"),
      ).toBeNull();
    });

    it("adds several with the plus", () => {
      const onChange = setup({
        isSingle: false,
        orientations: [residents],
        otherIds: [],
      });

      fireEvent.click(
        screen.getByRole("button", {
          name: "Dodaj orientację: Kto decyduje? · Prawa strona",
        }),
      );
      fireEvent.click(screen.getByRole("checkbox", { name: "Rowerzysta" }));
      fireEvent.click(screen.getByRole("button", { name: "Gotowe (2)" }));

      expect(onChange).toHaveBeenCalledWith(["b", "c"]);
    });
  });

  describe("given a compass end with no orientation", () => {
    it("shows the empty slot on the track, marked while a pill is over it, and the end's name alone", () => {
      drop.isOver = true;
      setup({ isSingle: false, orientations: [], otherIds: [] });

      expect(screen.getByText("Prawa strona")).toBeTruthy();
      expect(screen.getAllByTestId("orientation-slot")).toHaveLength(1);
      expect(
        screen.getByTestId("orientation-slot").getAttribute("data-drop-target"),
      ).toBe("true");
    });
  });

  describe("while the orientation of the other end is over it", () => {
    it("shows that it refuses it", () => {
      drop.isRefused = true;
      setup();

      const end = screen
        .getByTestId("orientation-pill")
        .closest("[data-refused]");

      expect(end?.className).toContain("outline-gi-red");
    });
  });

  describe("on a phone", () => {
    it("opens the sheet from the round avatar, where the orientation is removed", () => {
      const onChange = setup({ isPhone: true });

      fireEvent.click(
        screen.getByRole("button", {
          name: "Zmień orientację: Głos mieszkańców",
        }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Usuń orientację" }));

      expect(onChange).toHaveBeenCalledWith([]);
      expect(screen.queryByTestId("orientation-picker")).toBeNull();
    });

    it("closes the sheet with its cross", () => {
      setup({ isPhone: true });

      fireEvent.click(
        screen.getByRole("button", {
          name: "Zmień orientację: Głos mieszkańców",
        }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(screen.queryByTestId("orientation-picker")).toBeNull();
    });
  });
});
