import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AxisRowHead } from "./AxisRowHead";

const setup = (props: Partial<Parameters<typeof AxisRowHead>[0]> = {}) => {
  const handlers = {
    onRename: vi.fn(),
    onCategoryChange: vi.fn(),
    onKindChange: vi.fn(),
    onDelete: vi.fn(),
  };

  renderWithI18n(
    <AxisRowHead
      title="Transport"
      kind="regular"
      category={{ categoryId: "t", groupLead: false }}
      categories={[{ id: "t", name: "Transport" }]}
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

describe("<AxisRowHead />", () => {
  describe("given an axis in a sortable list", () => {
    it("shows the grip, the title, the category, the type and the trash", () => {
      setup({
        handleProps: { "aria-label": "Przeciągnij: Transport", ref: vi.fn() },
      });

      expect(
        screen.getByRole("button", { name: "Przeciągnij: Transport" }),
      ).toBeTruthy();
      expect(screen.getByRole("textbox", { name: "Nazwa osi" })).toBeTruthy();
      expect(
        screen.getByRole("button", { name: "Kategoria osi: Transport" }),
      ).toBeTruthy();
      expect(screen.getByRole("radiogroup", { name: "Typ osi" })).toBeTruthy();
    });
  });

  describe("given an axis alone", () => {
    it("has no grip", () => {
      setup();

      expect(screen.queryByRole("button", { name: /Przeciągnij/ })).toBeNull();
    });
  });

  describe("when the trash is pressed", () => {
    it("asks to delete the axis, named by its title", () => {
      const { onDelete } = setup();

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń oś: Transport" }),
      );

      expect(onDelete).toHaveBeenCalledTimes(1);
    });

    it("names an axis without a title Nowa oś", () => {
      setup({ title: "" });

      expect(
        screen.getByRole("button", { name: "Usuń oś: Nowa oś" }),
      ).toBeTruthy();
    });
  });

  describe("when another type is picked", () => {
    it("asks for it", () => {
      const { onKindChange } = setup();

      fireEvent.click(
        screen.getByRole("radio", { name: "Pionowa w kompasie" }),
      );

      expect(onKindChange).toHaveBeenCalledWith("compass_y");
    });
  });
});
