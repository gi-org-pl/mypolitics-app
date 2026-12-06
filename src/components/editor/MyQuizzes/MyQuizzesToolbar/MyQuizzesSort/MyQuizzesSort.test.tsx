import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesSort } from "./MyQuizzesSort";

describe("<MyQuizzesSort />", () => {
  describe("given the order by status", () => {
    it("says it on a closed button", () => {
      renderWithI18n(<MyQuizzesSort sort="status" onChange={vi.fn()} />);

      expect(
        screen.getByRole("button", { name: "Sortuj: Według statusu" }),
      ).toHaveAttribute("aria-expanded", "false");
    });
  });

  describe("when another order is picked", () => {
    it("gives it and closes the menu, focus back on the button", () => {
      const onChange = vi.fn();

      renderWithI18n(<MyQuizzesSort sort="status" onChange={onChange} />);
      const button = screen.getByRole("button", { name: /Sortuj/ });

      fireEvent.click(button);
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Nazwa" }));

      expect(onChange).toHaveBeenCalledWith("title");
      expect(screen.queryByRole("menu")).toBeNull();
      expect(button).toHaveFocus();
    });
  });
});
