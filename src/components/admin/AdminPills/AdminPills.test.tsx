import { fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminPills } from "./AdminPills";

const PILLS = [
  { value: "new", label: "Nowe", count: 4 },
  { value: "old", label: "Stare", count: 0 },
  { value: "all", label: "Wszystkie" },
];

const renderPills = (value: string) => {
  const onChange = vi.fn();
  renderWithI18n(
    <AdminPills label="Wiek" pills={PILLS} value={value} onChange={onChange} />,
  );

  return onChange;
};

describe("<AdminPills />", () => {
  afterEach(() => vi.restoreAllMocks());

  describe("given pills, some with a count", () => {
    it("shows them as a named group with the chosen one pressed", () => {
      renderPills("old");

      expect(screen.getByRole("group", { name: "Wiek" })).toHaveTextContent(
        "Nowe 4Stare 0Wszystkie",
      );
      expect(screen.getByRole("button", { pressed: true })).toHaveTextContent(
        "Stare",
      );
    });
  });

  describe("given a row wider than the screen", () => {
    it("starts with the chosen pill in view", () => {
      vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockReturnValue(400);
      renderPills("all");

      expect(screen.getByRole("group", { name: "Wiek" }).scrollLeft).toBe(368);
    });
  });

  describe("when a pill is pressed", () => {
    it("asks for its value", () => {
      const onChange = renderPills("all");

      fireEvent.click(screen.getByRole("button", { name: "Nowe 4" }));

      expect(onChange).toHaveBeenCalledWith("new");
    });
  });
});
