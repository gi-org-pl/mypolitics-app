import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { OrientationGroup } from "@/types/orientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleKindSelect } from "./ModuleKindSelect";

const GROUPS: OrientationGroup[] = [
  { id: "idea", label: "Idee", orientations: [{ id: "a", name: "A" }] },
  { id: "pole", label: "Bieguny", orientations: [{ id: "c", name: "C" }] },
];

const renderSelect = (
  props: Partial<React.ComponentProps<typeof ModuleKindSelect>> = {},
) => {
  const onChange = vi.fn();

  renderWithI18n(
    <>
      <span id="label">Orientacje</span>
      <ModuleKindSelect
        labelledBy="label"
        groups={GROUPS}
        hasPick={false}
        onChange={onChange}
        {...props}
      />
    </>,
  );

  return onChange;
};

const open = () =>
  fireEvent.keyDown(screen.getByRole("button", { name: /Orientacje/ }), {
    key: "Enter",
  });

describe("<ModuleKindSelect />", () => {
  describe("given a whole kind", () => {
    it("shows its label as the value", () => {
      renderSelect({ kind: "pole" });

      expect(screen.getByText("Bieguny")).toBeTruthy();
    });
  });

  describe("given no kind and no pick", () => {
    it("asks for a kind", () => {
      renderSelect();

      expect(screen.getByText("Wybierz rodzaj")).toBeTruthy();
    });
  });

  describe("given orientations picked one by one", () => {
    it("says so", () => {
      renderSelect({ hasPick: true });

      expect(screen.getByText("Wybrane pojedynczo")).toBeTruthy();
    });
  });

  describe("when it is opened", () => {
    it("lists the kinds, the chosen one selected", () => {
      renderSelect({ kind: "idea" });

      open();

      const items = screen.getAllByRole("menuitemradio");

      expect(items.map(({ textContent }) => textContent)).toEqual([
        "Idee",
        "Bieguny",
      ]);
      expect(items[0].getAttribute("aria-checked")).toBe("true");
      expect(items[1].getAttribute("aria-checked")).toBe("false");
    });
  });

  describe("when a kind is picked", () => {
    it("hands on every orientation of it", () => {
      const onChange = renderSelect();

      open();
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Bieguny" }));

      expect(onChange).toHaveBeenCalledWith(["c"]);
    });
  });
});
