import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { CategoryChoice } from "./CategoryChoice";

describe("<CategoryChoice />", () => {
  describe("given the current category", () => {
    it("is checked, bold on grey, with a tick", () => {
      render(<CategoryChoice name="Transport" isChecked onPick={vi.fn()} />);

      const choice = screen.getByRole("menuitemradio", { name: "Transport" });

      expect(choice.getAttribute("aria-checked")).toBe("true");
      expect(choice.className).toContain("font-bold");
      expect(choice.className).toContain("bg-gi-ash");
      expect(choice.querySelector("[aria-hidden=true]")).toBeTruthy();
    });
  });

  describe("given another category", () => {
    it("is not checked and has no tick", () => {
      render(
        <CategoryChoice name="Finanse" isChecked={false} onPick={vi.fn()} />,
      );

      const choice = screen.getByRole("menuitemradio", { name: "Finanse" });

      expect(choice.getAttribute("aria-checked")).toBe("false");
      expect(choice.className).not.toContain("font-bold");
      expect(choice.querySelector("[aria-hidden=true]")).toBeNull();
    });
  });

  describe("when pressed", () => {
    it("picks it", () => {
      const onPick = vi.fn();

      render(
        <CategoryChoice name="Finanse" isChecked={false} onPick={onPick} />,
      );
      fireEvent.click(screen.getByRole("menuitemradio"));

      expect(onPick).toHaveBeenCalledTimes(1);
    });
  });
});
