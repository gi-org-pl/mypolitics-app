import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizToolbar } from "./QuizToolbar";

const COUNTS = {
  resultKinds: { identity: 2, ideology: 11, party: 8, candidate: 1 },
  tags: { history: 2, world: 1 },
  lengths: { short: 6, medium: 5, long: 2 },
};

const renderToolbar = (onChange = vi.fn()) => {
  renderWithI18n(
    <QuizToolbar
      filters={{
        ...DEFAULT_QUIZ_FILTERS,
        query: "lata",
        tags: ["history"],
        resultKinds: ["identity"],
      }}
      counts={COUNTS}
      resultCount={3}
      onChange={onChange}
    >
      <h1>Quizy</h1>
    </QuizToolbar>,
  );

  return onChange;
};

describe("<QuizToolbar />", () => {
  describe("given filters", () => {
    it("shows the heading passed in, the search, the topics, the menus and the order", () => {
      renderToolbar();

      expect(
        screen.getByRole("heading", { level: 1, name: "Quizy" }),
      ).toBeInTheDocument();
      expect(
        within(screen.getByRole("search", { name: "Szukaj quizów" })).getByRole(
          "searchbox",
          { name: "Szukaj" },
        ),
      ).toHaveValue("lata");
      expect(
        within(screen.getByRole("group", { name: "Temat" })).getByRole(
          "button",
          { pressed: true },
        ),
      ).toHaveAccessibleName("Historia");
      expect(
        screen.getByRole("button", { name: "Wynik Tożsamość" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Czas" })).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Sortuj: Najpopularniejsze" }),
      ).toBeInTheDocument();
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
        children: <h1>Quizy</h1>,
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

  describe("when a topic is chosen", () => {
    it("passes it on in place of the one before", () => {
      const onChange = renderToolbar();

      fireEvent.click(screen.getByRole("button", { name: "Świat" }));

      expect(onChange).toHaveBeenCalledWith({ tags: ["world"] });
    });
  });

  describe("when options of the menus are chosen", () => {
    it("passes each on with those already chosen in its menu", () => {
      const onChange = renderToolbar();

      fireEvent.click(screen.getByRole("button", { name: "Wynik Tożsamość" }));
      fireEvent.click(screen.getByRole("button", { name: /^Partie/ }));

      expect(onChange).toHaveBeenLastCalledWith({
        resultKinds: ["identity", "party"],
      });

      fireEvent.click(screen.getByRole("button", { name: "Czas" }));
      fireEvent.click(screen.getByRole("button", { name: /^20\+ min/ }));

      expect(onChange).toHaveBeenLastCalledWith({ lengths: ["long"] });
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
