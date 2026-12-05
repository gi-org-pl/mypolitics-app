import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationTypeSelect } from "./OrientationTypeSelect";

const open = () =>
  fireEvent.keyDown(screen.getByRole("button", { name: "Typ orientacji" }), {
    key: "Enter",
  });

describe("<OrientationTypeSelect />", () => {
  describe("when it is opened", () => {
    it("offers all nine kinds, each with its icon, the current one selected", () => {
      renderWithI18n(
        <OrientationTypeSelect value="organisation" onChange={vi.fn()} />,
      );

      open();

      const items = screen.getAllByRole("menuitemradio");

      expect(items.map(({ textContent }) => textContent)).toEqual([
        "Organizacja",
        "Idea",
        "Tożsamość",
        "Wartość",
        "Styl",
        "Postać",
        "Miejsce",
        "Biegun",
        "Inne",
      ]);
      expect(items.every((item) => item.querySelector("[aria-hidden]"))).toBe(
        true,
      );
      expect(items[0].getAttribute("aria-checked")).toBe("true");
    });
  });

  describe("when a kind is picked", () => {
    it("hands it on", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <OrientationTypeSelect value="organisation" onChange={onChange} />,
      );
      open();
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Biegun" }));

      expect(onChange).toHaveBeenCalledWith("pole");
    });
  });

  describe("given a kind the table does not know", () => {
    it("shows it as Inne", () => {
      renderWithI18n(
        <OrientationTypeSelect value="newer" onChange={vi.fn()} />,
      );

      expect(screen.getByText("Inne")).toBeTruthy();
    });
  });
});
