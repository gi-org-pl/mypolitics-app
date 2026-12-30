import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizToolbar } from "./AdminQuizToolbar";

const renderToolbar = () => {
  const onChange = vi.fn();

  renderWithI18n(
    <AdminQuizToolbar
      filters={DEFAULT_ADMIN_QUIZ_FILTERS}
      resultCount={3}
      hasSolves
      onChange={onChange}
    />,
  );

  return onChange;
};

describe("<AdminQuizToolbar />", () => {
  describe("when a search is typed", () => {
    it("passes it on", () => {
      const onChange = renderToolbar();

      fireEvent.change(
        screen.getByRole("searchbox", { name: "Tytuł lub adres" }),
        { target: { value: "klimat" } },
      );

      expect(onChange).toHaveBeenCalledWith({ query: "klimat" });
    });
  });

  describe("when a status is chosen", () => {
    it("passes it on", () => {
      const onChange = renderToolbar();

      fireEvent.click(screen.getByRole("button", { name: "Szkice" }));

      expect(onChange).toHaveBeenCalledWith({ tab: "draft" });
    });
  });

  describe("when an option of a menu is chosen", () => {
    it("passes it on", () => {
      const onChange = renderToolbar();

      fireEvent.click(screen.getByRole("button", { name: "Brakuje" }));
      fireEvent.click(screen.getByRole("button", { name: "Adres" }));

      expect(onChange).toHaveBeenCalledWith({ gaps: ["address"] });
    });
  });

  describe("when an order is chosen", () => {
    it("passes it on", () => {
      const onChange = renderToolbar();

      fireEvent.keyDown(
        screen.getByRole("button", { name: "Sortuj: Najnowsze" }),
        { key: "Enter" },
      );
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Tytuł A-Z" }));

      expect(onChange).toHaveBeenCalledWith({ sort: "title" });
    });
  });
});
