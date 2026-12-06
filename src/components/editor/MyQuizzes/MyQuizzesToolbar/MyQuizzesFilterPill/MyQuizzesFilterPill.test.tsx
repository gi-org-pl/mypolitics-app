import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesFilterPill } from "./MyQuizzesFilterPill";

describe("<MyQuizzesFilterPill />", () => {
  describe("given a status group", () => {
    it("names it with its count, and is chosen on a press", () => {
      const onSelect = vi.fn();

      renderWithI18n(
        <MyQuizzesFilterPill
          filter="returned"
          count={1}
          isActive={false}
          onSelect={onSelect}
        />,
      );

      const pill = screen.getByRole("button", { name: "Do poprawy 1" });

      expect(pill).toHaveAttribute("aria-pressed", "false");
      fireEvent.click(pill);
      expect(onSelect).toHaveBeenCalledWith("returned");
    });
  });

  describe("given the chosen filter of everything", () => {
    it("is pressed and filled", () => {
      renderWithI18n(
        <MyQuizzesFilterPill
          filter="all"
          count={6}
          isActive
          onSelect={vi.fn()}
        />,
      );

      const pill = screen.getByRole("button", { name: "Wszystkie 6" });

      expect(pill).toHaveAttribute("aria-pressed", "true");
      expect(pill).toHaveClass("bg-gi-primary");
    });
  });
});
