import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizToolbar } from "./QuizToolbar";

const COUNTS = {
  resultKinds: { identity: 2, ideology: 11, party: 8, candidate: 1 },
  tags: {},
  lengths: { short: 6, medium: 5, long: 2 },
};

const renderToolbar = (onChange = vi.fn()) => {
  renderWithI18n(
    <QuizToolbar
      filters={{ ...DEFAULT_QUIZ_FILTERS, query: "lata", category: "social" }}
      counts={COUNTS}
      resultCount={3}
      onChange={onChange}
    />,
  );

  return onChange;
};

describe("<QuizToolbar />", () => {
  describe("given filters", () => {
    it("is a search region with the search, the tabs, Filtry and the order", () => {
      renderToolbar();

      const toolbar = screen.getByRole("search", { name: "Szukaj quizów" });

      expect(screen.getByRole("searchbox", { name: "Szukaj" })).toHaveValue(
        "lata",
      );
      expect(
        screen.getByRole("tab", { name: "Społecznościowe" }),
      ).toHaveAttribute("aria-selected", "true");
      expect(
        screen.getByRole("button", { name: "Filtry" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Sortuj: Najpopularniejsze" }),
      ).toBeInTheDocument();
      expect(toolbar).toHaveClass("flex-wrap");
    });
  });

  describe("when the search changes", () => {
    it("passes the new search on", () => {
      const onChange = renderToolbar();

      fireEvent.change(screen.getByRole("searchbox"), {
        target: { value: "lat" },
      });

      expect(onChange).toHaveBeenCalledWith({ query: "lat" });
    });
  });

  describe("when the search changes before the filters come back", () => {
    it("shows the new text at once", () => {
      renderToolbar();

      fireEvent.change(screen.getByRole("searchbox"), {
        target: { value: "lata 9" },
      });

      expect(screen.getByRole("searchbox")).toHaveValue("lata 9");
    });
  });

  describe("when the search is cleared by another control", () => {
    it("shows the cleared search", () => {
      const props = {
        counts: COUNTS,
        resultCount: 3,
        onChange: vi.fn(),
      };
      const { rerender } = renderWithI18n(
        <QuizToolbar
          {...props}
          filters={{ ...DEFAULT_QUIZ_FILTERS, query: "lata" }}
        />,
      );

      rerender(
        <I18nProvider i18n={i18n}>
          <QuizToolbar {...props} filters={DEFAULT_QUIZ_FILTERS} />
        </I18nProvider>,
      );

      expect(screen.getByRole("searchbox")).toHaveValue("");
    });
  });

  describe("when a tab is chosen", () => {
    it("passes its category on", () => {
      const onChange = renderToolbar();

      fireEvent.click(screen.getByRole("tab", { name: "Wyborcze" }));

      expect(onChange).toHaveBeenCalledWith({ category: "electoral" });
    });
  });

  describe("when an order is chosen", () => {
    it("passes it on", () => {
      const onChange = renderToolbar();

      fireEvent.keyDown(
        screen.getByRole("button", { name: "Sortuj: Najpopularniejsze" }),
        { key: "Enter" },
      );
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Najnowsze" }));

      expect(onChange).toHaveBeenCalledWith({ sort: "newest" });
    });
  });
});
